import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarContainer, Input, Button } from '../SearchBar/SearchBar.styles.';


export default function SearchBar() {
const [query, setQuery] = useState('');
const navigate = useNavigate();


const handleSearch = () => {
navigate(`/?search=${query}`);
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