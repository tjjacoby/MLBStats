import React, { useState } from 'react';


    // Define the shape of your data
interface Item {
  id: number;
  name: string;
}
const HOST = 'https://statsapi.mlb.com';

export const SearchBar: React.FC = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);


  // Handle input changes with proper TypeScript event typing
const handleInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const value = e.target.value;
  setQuery(value);
  
  if (value.length >= 2) {
    try {
      const response = await fetch(`${HOST}/api/v1/people/search?names=${value}`);
      const data = await response.json();
      
      // only want name of players, not all the data
      setResults(data.people.map((person: any) => person.fullName));
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }
};


  return (
    <div>
      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={handleInputChange}
        className="search-input"
      />
      <ul>
       {results.slice(0, 5).map((name: string, index: number) => (
        <li key={index}><a href={`https://statsapi.mlb.com/api/v1/people/${name}`} >{name}</a></li>
        ))}
      </ul>
    </div>
  );
};
