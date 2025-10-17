import { useEffect, useState } from "react";
import "./styles.css";

function MainPage() {
  const [campaigns, setCampaigns] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://campaigns-1.onrender.com/campaigns")
      .then((res) => res.json())
      .then((data) => {
        setCampaigns(data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching campaigns:", err);
        setLoading(false);
      });
  }, []);

  const filtered =
    filter === "All" ? campaigns : campaigns.filter((c) => c.status === filter);

  return (
    <div className="main-container">
      <h1 className="page-title">Marketing Campaigns</h1>

      <div className="filter-container">
        <label className="filter-label">Filter:</label>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="filter-select"
        >
          <option value="All">All</option>
          <option value="Active">Active</option>
          <option value="Paused">Paused</option>
        </select>
      </div>

      {loading ? (
        <div className="loader"></div>
      ) : (
        <div className="table-container">
          <table className="campaign-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Campaign Name</th>
                <th>Status</th>
                <th>Clicks</th>
                <th>Cost</th>
                <th>Impressions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, idx) => (
                <tr key={idx}>
                  <td>{idx+1}</td>
                  <td>{c.name}</td>
                  <td>{c.status}</td>
                  <td>{c.clicks}</td>
                  <td>₹{(c.cost*83).toFixed(2)}</td>
                  <td>{c.impressions}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="5" className="no-data">
                    No campaigns found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default MainPage;
