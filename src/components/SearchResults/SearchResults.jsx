import { useSelector, useDispatch } from "react-redux";
import { addSong } from "../../redux/slices/librarySlice";

export default function SearchResults() {
  const { results, loading, error } = useSelector(state => state.search);
  const dispatch = useDispatch();

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      {results.map(album => (
        <div key={album.idAlbum}>
          <p>{album.strAlbum} – {album.strArtist}</p>
          <button
            onClick={() =>
              dispatch(addSong({
                id: album.idAlbum,
                title: album.strAlbum,
                artist: album.strArtist,
              }))
            }
          >
            Agregar a mi biblioteca
          </button>
        </div>
      ))}
    </div>
  );
}
