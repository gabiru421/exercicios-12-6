export default function SearchBar({ query, setQuery, onSearch }) {
  return (
    <form className="search-form" onSubmit={onSearch}>
      <input 
        type="text" 
        value={query} 
        onChange={(e) => setQuery(e.target.value)} 
        placeholder="Buscar filmes, séries ou imagens..."
        required
      />
      <button type="submit">Buscar</button>
    </form>
  );
}

