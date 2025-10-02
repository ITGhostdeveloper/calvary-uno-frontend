import { useState } from "react";
import { searchVerses } from "../../utils/ThirdPartyApi";

function SearchForm() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query) return;

    const verses = await searchVerses(query);
    setResults(Array.isArray(verses) ? verses : []);
  };

  return (
    <div className="search">
      <h2 className="search__title">Busca un versículo</h2>
      <form className="search__form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="search__input"
          placeholder="Ejemplo: Juan 3:16 o amor"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" className="search__button">
          Buscar
        </button>
      </form>

      <div className="search__results">
        {results.length > 0 ? (
          results.map((verse, index) => (
            <div key={index} className="search__verse">
              <h3>{verse.reference}</h3>
              <p>{verse.content}</p>
            </div>
          ))
        ) : (
          <p>No hay resultados todavía.</p>
        )}
      </div>
    </div>
  );
}

export default SearchForm;
