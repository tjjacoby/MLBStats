import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)


const HOST = 'https://statsapi.mlb.com';

async function getSports() {
  const response = await fetch(`${HOST}/api/v1/sports`);
  const data = await response.json();
  
  for (let sport of data.sports) {
    if (sport.id === 1) {
      console.log(sport.name);
      break;
    }
  }
}

// async function getPLayerNames(playerName: string): number {
  
//   return 0;

// }

// async function getPlayerStats(playerName: string){
  
// }

getSports();
