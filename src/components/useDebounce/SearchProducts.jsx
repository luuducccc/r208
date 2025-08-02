import { useState, useEffect } from "react";
import "./SearchProducts.css";

const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

const SearchProducts = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (debouncedSearchTerm) {
      setIsSearching(true);

      console.log(` tìm kiếm : "${debouncedSearchTerm}"`);
      setTimeout(() => {
        const fakeResults = [
          ` 1 cho "${debouncedSearchTerm}"`,
          ` 2 cho "${debouncedSearchTerm}"`,
          ` 3 cho "${debouncedSearchTerm}"`,
        ];
        setResults(fakeResults);
        setIsSearching(false);
      }, 1000);
    } else {
      setResults([]);
    }
  }, [debouncedSearchTerm]);

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Tìm kiếm ..."
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />
      {isSearching && <div className="searching-indicator"> tìm kiếm...</div>}
      <ul className="results-list">
        {results.map((result, index) => (
          <li key={index}>{result}</li>
        ))}
      </ul>
    </div>
  );
};

export default SearchProducts;
