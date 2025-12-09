import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Card, BackButton } from "./SongDetail.styles";

export default function SongDetail() {
  const { id } = useParams();
  const [song, setSong] = useState(null);

  useEffect(() => {
    fetch(`/api/album.php?m=${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.album && data.album.length > 0) {
          setSong(data.album[0]);
        }
      })
      .catch((err) => console.error("Error:", err));
  }, [id]);

  if (!song) return <p>Cargando...</p>;

  return (
    <Container>
      <Card>
        <h2>{song.strAlbum}</h2>
        <p><strong>Artista:</strong> {song.strArtist}</p>
        <p><strong>Año:</strong> {song.intYearReleased}</p>
        <p><strong>Género:</strong> {song.strGenre}</p>
        <p><strong>Descripción:</strong> {song.strDescriptionEN}</p>

        {song.strAlbumThumb && (
          <img src={song.strAlbumThumb} alt={song.strAlbum} />
        )}

        <BackButton as={Link} to="/">
          ← Volver
        </BackButton>
      </Card>
    </Container>
  );
}
