
import { useState } from "react";
import type { FormEvent } from "react";

interface DogSearchProps {
  onSearch: (breed: string) => void;
  loading: boolean;
}

const DogSearch = ({ onSearch, loading }: DogSearchProps) => {
  const [breed, setBreed] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(breed.trim());
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-input-wrapper">
        <span className="search-icon">⌕</span>

        <input
          type="text"
          placeholder="Search a dog breed..."
          value={breed}
          onChange={(event) => setBreed(event.target.value)}
          disabled={loading}
          aria-label="Search dog breed"
        />

        {breed && (
          <button
            type="button"
            className="clear-button"
            onClick={() => setBreed("")}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>

      <button
        type="submit"
        className="fetch-button"
        disabled={loading}
      >
        {loading ? "FETCHING..." : "FETCH"}
        <span>↗</span>
      </button>
    </form>
  );
};

export default DogSearch;
