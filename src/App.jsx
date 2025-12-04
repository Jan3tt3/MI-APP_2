import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import SearchResults from "./components/SearchResults";
import SongDetail from "./pages/SongDetail";
import { useState } from "react";

function App() {
  const [artist, setArtist] = useState("");

  return (
    <div className="app-root">
      <Header />
      <SearchBar setArtist={setArtist} />

      <Routes>
        <Route path="/" element={<SearchResults artist={artist} />} />
        <Route path="/song/:id" element={<SongDetail />} />
      </Routes>
    </div>
  );
}

export default App;
