import React, { useState, useEffect } from "react";

export default function Websites() {
  const [domains, setDomains] = useState([]);
  const [newDomain, setNewDomain] = useState("");
  const [snippet, setSnippet] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token"); // use your actual token storage

  useEffect(() => {
    fetchDomains();
  }, []);

  async function fetchDomains() {
    if (!token) return; // no token, can't fetch

    try {
      const res = await fetch("http://localhost:5000/api/websites/getdomains", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch domains");
      setDomains(data);
    } catch (error) {
      alert(error.message);
    }
  }

  async function addDomain(e) {
    e.preventDefault();
    if (!newDomain) return;

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/websites", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ domain: newDomain }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Failed to add domain");

      setDomains((prev) => [
        ...prev,
        { domain: newDomain, siteId: data.siteId },
      ]);
      setNewDomain("");
    } catch (err) {
      alert(err.message);
    }
    setLoading(false);
  }

  async function getSnippet(siteId) {
    setLoading(true);
    try {
      const res = await fetch(
        `http://localhost:5000/api/websites/${siteId}/snippet`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const data = await res.text();

      if (!res.ok) throw new Error("Failed to get snippet");

      setSnippet(data);
    } catch (err) {
      alert(err.message);
    }
    setLoading(false);
  }

  return (
    <div>
      <h2>Manage Your Domains</h2>
      <form onSubmit={addDomain}>
        <input
          type="text"
          placeholder="example.com"
          value={newDomain}
          onChange={(e) => setNewDomain(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          Add Domain
        </button>
      </form>

      <ul>
        {domains.map(({ domain, siteId }) => (
          <li key={siteId}>
            {domain}
            <button onClick={() => getSnippet(siteId)}>Get Snippet</button>
          </li>
        ))}
      </ul>

      {snippet && (
        <div>
          <h3>Embed This Script</h3>
          <textarea
            readOnly
            rows={8}
            value={snippet}
            style={{ width: "100%" }}
          />
        </div>
      )}
    </div>
  );
}
