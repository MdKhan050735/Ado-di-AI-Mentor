const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";

export const apiService = {
  analyze: async (data) => {
    const res = await fetch(`${API_BASE_URL}/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },
  getPlan: async (data) => {
    const res = await fetch(`${API_BASE_URL}/plan`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },
  getMotivation: async () => {
    const res = await fetch(`${API_BASE_URL}/motivate`);
    return res.json();
  },
  getDashboard: async (data) => {
    const res = await fetch(`${API_BASE_URL}/dashboard`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },
};
