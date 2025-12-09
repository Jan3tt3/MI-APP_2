import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { List, Card } from "./SearchResults.styles";

export default function SearchResults() {
  const [params] = useSearchParams();
  const artist = params.get("search");
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!artist) return;

    setLoading(true);

    fetch(`/api/searchalbum.php?s=${artist}`)
      .then((res) => res.json())
      .then((data) => {
        setAlbums(data.album || []);
      })
      .catch((err) => console.error("Error:", err))
      .finally(() => setLoading(false));
  }, [artist]);

  if (loading) return <p>Cargando...</p>;
  if (!albums.length) return <p>No hay resultados.</p>;

  return (
    <List>
      {albums.map((album) => (
        <Link key={album.idAlbum} to={`/song/${album.idAlbum}`}>
          <Card>
            <h3>{album.strAlbum}</h3>
            <p>{album.strArtist}</p>
            <p>{album.intYearReleased}</p>
          </Card>
        </Link>
      ))}
    </List>
  );
}
