import { useSelector, useDispatch } from "react-redux";
import { removeSong } from "../../redux/libraryActions";

export default function Library() {
  const dispatch = useDispatch();
  const songs = useSelector(state => state.library);

  if (!songs || songs.length === 0) {
    return <p>No hay canciones en tu biblioteca</p>;
  }

  return (
    <div>
      <h2>Mi Biblioteca</h2>

      {songs.map(song => (
        <div key={song.id}>
          <p>
            {song.title} – {song.artist}
          </p>
          <button onClick={() => dispatch(removeSong(song.id))}>
            Eliminar
          </button>
        </div>
      ))}
    </div>
  );
}