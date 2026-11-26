
import { useState } from "react";

import Header from "./assets/components/Header";
import DogSearch from "./assets/components/dogSearch";
import DogCard from "./assets/components/dogCard";

import {
  fetchDogByBreed,
  fetchRandomDog,
} from "./assets/services/dogApi";

import type { Dog } from "./assets/types/dog";

import "./App.css";

function App() {
  const [dog, setDog] = useState<Dog | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (breed: string) => {
    setLoading(true);
    setError("");
    setDog(null);

    try {
      const result = breed
        ? await fetchDogByBreed(breed)
        : await fetchRandomDog();

      setDog(result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <section className="hero-section">
          <span className="eyebrow">
            A LITTLE WORLD OF PAWS
          </span>

          <h1>
            Big paws, little quirks,
            <br />
            <span>endless charm.</span>
          </h1>

          <p className="hero-description">
            Meet the breeds behind the wagging tails, funny habits,
            and unforgettable personalities.
          </p>

          <DogSearch
            onSearch={handleSearch}
            loading={loading}
          />

          <span className="search-hint">
            TYPE A BREED OR LEAVE EMPTY FOR A SURPRISE
          </span>
        </section>

        <section className="result-section">
          {loading && (
            <div className="loading-state">
              <div className="loading-spinner" />
              <p>Finding...</p>
            </div>
          )}

          {error && !loading && (
            <div className="error-state">
              <span>!</span>
              <p>{error}</p>
            </div>
          )}

          {dog && !loading && (
            <DogCard dog={dog} />
          )}

          {!dog && !loading && !error && (
            <div className="empty-state">
              <span className="empty-icon">🐕</span>
              <p>Your next dog discovery starts here.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
