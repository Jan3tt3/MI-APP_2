import { useState } from "react";

export default function SearchResults() {
  const [search, setSearch] = useState("");     // <--- AQUÍ ES DONDE SE DEFINE
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!search.trim()) return;

    setLoading(true);

    try {
      const response = await fetch(`/api/searchalbum.php?s=${search}`);

      if (!response.ok) throw new Error("Error al obtener los datos");

      const data = await response.json();

      console.log("Respuesta API:", data);

      setResults(data.album || []);
    } catch (error) {
      console.error("Error:", error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Búsqueda de Álbumes</h2>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Buscar artista..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "10px", width: "250px" }}
        />
        <button style={{ padding: "10px 20px", marginLeft: "10px" }}>
          Buscar
        </button>
      </form>

      {loading && <p>Cargando...</p>}

      <ul style={{ marginTop: "20px" }}>
        {results.map((album) => (
          <li key={album.idAlbum}>
            <strong>{album.strAlbum}</strong> — {album.strArtist}
          </li>
        ))}
      </ul>
    </div>
  );
}
