import { useState } from 'react';
import SearchBar from './components/SearchBar';
import MediaGrid from './components/MediaGrid';
import './styles.css';


//import cyberpunk from './assets/cyberpunk.jpg';
//import neoncar from './assets/neoncar.jpg';
//import synthwave from './assets/synthwave.jpg';
//import futuristicUI from './assets/futuristic-ui.jpg';

export default function App() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();

    const mockData = [
      { id: '1a', title: 'Cyberpunk City', url: '/img/cyberpunk.jpg' },
      { id: '2b', title: 'Neon Car', url: '/img/neoncar.jpg' },
      { id: '3c', title: 'Retro Synthwave', url: '/img/synthwave.jpg' },
      { id: '4d', title: 'Futuristic UI', url: '/img/futuristic-ui.jpg' }

    ];

    setResults(mockData);
  };

  return (
    <div className="app-container">
      <h1>Buscador de Mídia</h1>

      <SearchBar
        query={query}
        setQuery={setQuery}
        onSearch={handleSearch}
      />

      <MediaGrid items={results} />
    </div>
  );
}