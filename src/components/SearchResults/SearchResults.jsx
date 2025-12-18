import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addSong } from "../../redux/libraryActions";
import { List, Card } from "./SearchResults.styles";

export default function SearchResults() {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();

  const query = searchParams.get("search");
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;

    setLoading(true);

    fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(
        query
      )}&entity=song&limit=10`
    )
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.results.map((song) => ({
          id: song.trackId.toString(),
          title: song.trackName,
          artist: song.artistName,
          album: song.collectionName,
        }));

        setSongs(formatted);
      })
      .catch((err) => console.error("Error al buscar canciones", err))
      .finally(() => setLoading(false));
  }, [query]);

  if (!query) {
    return <p>Busca un artista para ver resultados</p>;
  }

  if (loading) {
    return <p>Buscando canciones...</p>;
  }

  return (
    <>
      <h2>Resultados para "{query}"</h2>

      <List>
        {songs.map((song) => (
          <Card key={song.id}>
            <p><strong>{song.title}</strong></p>
            <p>{song.artist}</p>
            <p>{song.album}</p>

            <button onClick={() => dispatch(addSong(song))}>
              Agregar a mi biblioteca
            </button>
          </Card>
        ))}
      </List>
    </>
  );
}
