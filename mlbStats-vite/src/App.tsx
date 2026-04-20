import { Routes, Route } from 'react-router-dom';
import { SearchBar } from './components/SearchBar';
import PlayerStatPage from './components/PlayerStatPage';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<SearchBar />} />
        <Route path="/player/:id/:fullName" element={<PlayerStatPage />} />
      </Routes>
    </div>
  )
}

export default App