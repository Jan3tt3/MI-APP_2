import { useSelector, useDispatch } from "react-redux";
import { removeSong } from "../../redux/slices/librarySlice";
import { LibraryContainer, SongCard } from "./Library.styles";

export default function Library() {
  const songs = useSelector(state => state.library);
  const dispatch = useDispatch();

  if (songs.length === 0) {
    return <p>No hay canciones en tu biblioteca</p>;
  }

  return (
    <LibraryContainer>
      <h2>Mi Biblioteca</h2>

      {songs.map(song => (
        <SongCard key={song.id}>
          <p>{song.title} – {song.artist}</p>
          <button onClick={() => dispatch(removeSong(song.id))}>
            Eliminar
          </button>
        </SongCard>
      ))}
    </LibraryContainer>
  );
}
