import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchBar.css';


    // Define the shape of your data
interface Player {
  id: number;
  fullName: string;
}
const HOST = 'https://statsapi.mlb.com';
  


export const SearchBar: React.FC = () => {
  
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const navigate = useNavigate();


  // Handle input changes with proper TypeScript event typing
const handleInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const value = e.target.value;
  setQuery(value);
  
  if (value.length >= 2) {
    try {
      const response = await fetch(`${HOST}/api/v1/people/search?names=${value}`);
      const data = await response.json();
      
      // only want name of players and id, not all the data
      // dont want to store all results, just 5 

      setResults(data.people.map((person: Player) => ({id: person.id, fullName: person.fullName})));
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }
};


  return (
    
    <div className = "search-container">
      <h1>Get your player stats, at Statoholic</h1>
      <h2>Player Search</h2>
      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={handleInputChange}
        className="search-input"
      />
      <ul>
       {results.slice(0, 5).map((player: Player, index: number) => (
        <li key={index}>
          <button onClick={() => navigate(`/player/${player.id}/${player.fullName.replace(/\s/g, "_")}`)}>
            {player.fullName}
          </button>
        </li>
        ))}
      </ul>
    </div>
  );
};