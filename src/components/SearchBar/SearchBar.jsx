import { useState } from "react";
import { useDispatch } from "react-redux";
import { fetchSongs } from "../../redux/slices/searchSlice";
import {
  BarContainer,
  Input,
  Button
} from "./SearchBar.styles.";


export default function SearchBar() {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();

  const handleSearch = () => {
    if (query.trim()) {
      dispatch(fetchSongs(query));
    }
  };

  return (
    <BarContainer>
      <Input
        placeholder="Busca un artista..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <Button onClick={handleSearch}>Buscar</Button>
    </BarContainer>
  );
}
