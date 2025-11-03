import React, { useState } from "react";

function App() {
  const [dictionary] = useState([
    {
      word: "React",
      meaning: "A JavaScript library for building user interfaces.",
    },
    { word: "Component", meaning: "A reusable building block in React." },
    { word: "State", meaning: "An object that stores data for a component." },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [definition, setDefinition] = useState("");

  const handleSearch = () => {
    const found = dictionary.find(
      (item) => item.word.toLowerCase() === searchTerm.trim().toLowerCase()
    );
    if (found) {
      setDefinition(found.meaning);
    } else {
      setDefinition("Word not found in the dictionary.");
    }
  };

  return (
    <div className="app-container">
      <h1 className="app-name">XDictionary App</h1>

      <div className="search-section">
        <input
          type="text"
          className="input-search"
          placeholder="Search for a word..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="search-btn" onClick={handleSearch}>
          Search
        </button>
      </div>

      <div className="definition-section">
        <h3 className="definition-title">Definition:</h3>
        <p className="definition">{definition}</p>
      </div>

      <style>{`
        body {
          margin: 0;
          background-color: #1f2937;
          font-family: Arial, sans-serif;
        }

        .app-container {
          background-color: white;
          color: black;
          width: 50%;
          margin: 100px auto;
          padding: 30px;
          border-radius: 8px;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }

        .app-name {
          font-size: 28px;
          font-weight: bold;
          margin-bottom: 20px;
          text-align: center;
        }

        .search-section {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
        }

        .input-search {
          padding: 8px;
          font-size: 16px;
          flex: 1;
          border: 1px solid #ccc;
          border-radius: 4px;
        }

        .search-btn {
          padding: 8px 16px;
          font-size: 16px;
          background-color: #2563eb;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }

        .search-btn:hover {
          background-color: #1e40af;
        }

        .definition-section {
          margin-top: 20px;
        }

        .definition-title {
          margin: 0;
          font-size: 18px;
        }

        .definition {
          margin-top: 5px;
          font-size: 16px;
        }
      `}</style>
    </div>
  );
}

export default App;
