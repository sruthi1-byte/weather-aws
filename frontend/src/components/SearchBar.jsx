function SearchBar({ city, setCity, onSearch }) {
  return (
    <div className="card search">
      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
      />

      <button onClick={onSearch}>Search</button>
    </div>
  );
}

export default SearchBar;