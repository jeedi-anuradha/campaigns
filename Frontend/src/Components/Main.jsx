import { useEffect, useState } from "react";

function MainPage() {
  const [campaigns, setCampaigns] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetch("http://localhost:5001/campaigns")
      .then((res) => res.json())
      .then((data) => setCampaigns(data.data))
      .catch((err) => console.error("Error fetching campaigns:", err));
  }, []);

  const filtered = filter === "All"
    ? campaigns
    : campaigns.filter((c) => c.status === filter);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Marketing Campaigns</h1>

      <div className="mb-4 flex justify-end">
        <label className="mr-2 font-medium">Filter:</label>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border rounded px-2 py-1"
        >
          <option value="All">All</option>
          <option value="Active">Active</option>
          <option value="Paused">Paused</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded shadow">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-3">Campaign Name</th>
              <th className="p-3">Status</th>
              <th className="p-3">Clicks</th>
              <th className="p-3">Cost</th>
              <th className="p-3">Impressions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c, idx) => (
              <tr key={idx} className="border-t hover:bg-gray-50">
                <td className="p-3">{c.name}</td>
                <td className="p-3">{c.status}</td>
                <td className="p-3">{c.clicks}</td>
                <td className="p-3">${c.cost.toFixed(2)}</td>
                <td className="p-3">{c.impressions}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan="5" className="p-3 text-center text-gray-500">
                  No campaigns found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MainPage;
