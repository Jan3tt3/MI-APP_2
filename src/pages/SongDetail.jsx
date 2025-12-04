import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function SongDetail() {
  const { id } = useParams();   // ID del álbum obtenido desde la URL
  const [album, setAlbum] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchAlbum() {
      try {
        setLoading(true);

        const response = await fetch(`/api/album.php?m=${id}`);

        if (!response.ok) {
          throw new Error("Error al obtener detalles del álbum");
        }

        const data = await response.json();

        if (!data || !data.album) {
          setError("No se encontraron detalles de este álbum");
          return;
        }

        setAlbum(data.album[0]); // toma el primer álbum devuelto
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchAlbum();
  }, [id]);

  if (loading) return <p>Cargando detalles...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!album) return <p>No hay datos disponibles.</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{album.strAlbum}</h2>
      <p><strong>Artista:</strong> {album.strArtist}</p>
      <p><strong>Año:</strong> {album.intYearReleased}</p>
      <p><strong>Género:</strong> {album.strGenre}</p>
      <p><strong>Descripción:</strong></p>
      <p>{album.strDescriptionEN || "Sin descripción."}</p>

      {album.strAlbumThumb && (
        <img
          src={album.strAlbumThumb}
          alt={album.strAlbum}
          style={{ width: "300px", marginTop: "20px" }}
        />
      )}
    </div>
  );
}
