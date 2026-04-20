import './PlayerStatPage.css';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const HOST = 'https://statsapi.mlb.com';



interface PlayerStats {

};

export default function PlayerStatPage() {
    const { id, fullName} = useParams();
    const decodedName = fullName ? fullName.replace(/_/g, " ") : "";

    const [selectedYear, setSelectedYear] = useState('2024');
    const [statType, setStatType] = useState('hitting');
    const [viewType, setViewType] = useState('season');
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    
    const generateYears = () => {
        const currentYear = new Date().getFullYear();
        const years = [];
        for (let i = currentYear; i >= 1900; i--) {
            years.push(i);
        }
        return years;
    };

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await fetch(`${HOST}/api/v1/people/${id}/stats?stats=${viewType}&group=${statType}&season=${selectedYear}`);
                const data = await response.json();
                console.log(data);
                setStats(data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching data:", error);
                setLoading(false);
            }
        };
        fetchStats();
    }, [id, selectedYear, statType, viewType]);

    const displayStats = () => {
        if (!stats) return null; // means player is not hitter/pitcher
        if (statType === 'hitting') {
            const hittingStats = stats.stats[0].splits[0].stat;
            return (
                <div>
                    <p>Batting Average: {hittingStats.avg}</p>
                    <p>At Bats: {hittingStats.atBats}</p>
                    <p>RBIs: {hittingStats.rbi}</p>
                    <p>Hits: {hittingStats.hits}</p>
                    <p>Home Runs: {hittingStats.homeRuns}</p>
                    <p>Fantasy Points:{getFantasyPoints(hittingStats)}</p>
                </div>
            );
        }
    }
    const getFantasyPoints = (hittingStats: any) => {
        return (hittingStats.runs * 1) + (hittingStats.hits * 2) + (hittingStats.homeRuns * 4);
    }

    return (
        <div className="player-container">
            <div className="filter-controls">
                <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)}>
                    {generateYears().map(year => (
                        <option key={year} value={year}>{year}</option>
                    ))}
                </select>

                <select value={statType} onChange={(e) => setStatType(e.target.value)}>
                    <option value="hitting">Hitting</option>
                    <option value="pitching">Pitching</option>
                </select>

                <select value={viewType} onChange={(e) => setViewType(e.target.value)}>
                    <option value="season">Season</option>
                    <option value="career">Career</option>
                </select>
            </div>

            <h1>Player Stat Page</h1>
            <h2>{decodedName}</h2>
            {loading && <p>Loading...</p>}
            {!loading && stats && displayStats()}
        </div>
    );
}


