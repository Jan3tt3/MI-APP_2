import { useState } from "react";
import SearchBar from "./components/SearchBar/SearchBar";
import SearchResults from "./components/SearchResults/SearchResults";
import SongDetail from "./components/SongDetail/SongDetail";

import { Routes, Route } from "react-router-dom";

function App() {
  const [search, setSearch] = useState("");

  return (
    <>
      <SearchBar search={search} setSearch={setSearch} />

      <Routes>
        <Route path="/" element={<SearchResults search={search} />} />
        <Route path="/song/:id" element={<SongDetail />} />
      </Routes>
    </>
  );
}

export default App;
