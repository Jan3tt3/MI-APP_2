import SearchBar from "./components/SearchBar/SearchBar";
import SearchResults from "./components/SearchResults/SearchResults";
import Library from "./components/Library/Library";

export default function App() {
  return (
    <div>
      <h1>Biblioteca Musical</h1>

      {/* Barra de búsqueda */}
      <SearchBar />

      {/* Resultados de búsqueda */}
      <SearchResults />

      {/* Biblioteca personal (Redux) */}
      <Library />
    </div>
  );
}
