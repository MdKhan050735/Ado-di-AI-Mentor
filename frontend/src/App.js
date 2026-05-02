import React, { useState, useEffect } from 'react';
import Dashboard from './pages/Dashboard';
import { apiService } from './services/api';

function App() {
  const [data, setData] = useState([
    { date: "2023-10-01", hours: 2, tasks: 5 },
    { date: "2023-10-02", hours: 4, tasks: 12 },
    { date: "2023-10-03", hours: 3, tasks: 8 }
  ]);
  const [stats, setStats] = useState({});
  const [motivation, setMotivation] = useState({});

  useEffect(() => {
    async function fetchData() {
      const d = await apiService.getDashboard(data);
      const m = await apiService.getMotivation();
      setStats(d);
      setMotivation(m);
    }
    fetchData();
  }, [data]);

  return (
    <div className="App">
      <Dashboard stats={stats} motivation={motivation} />
    </div>
  );
}

export default App;
