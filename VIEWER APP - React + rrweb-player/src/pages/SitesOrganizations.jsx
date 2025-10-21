import React from "react";
import "../styles/SitesOrganizations.css";

export default function SitesOrganizations() {
  return (
    <div className="container">
      <h1 className="title">Sites & Organizations</h1>

      <div className="search-bar">
        <input type="text" placeholder="Search by site or organization" />
        <div className="search-buttons">
          <button className="btn primary">+ New Site</button>
          <button className="btn outline">+ New Organization</button>
        </div>
      </div>

      <div className="account-owner">
        <p className="label">Account Owner</p>
        <p className="owner-name">
          Cloud Ops <span className="owner-id">ID: 3844474</span>
        </p>
        <div className="action-buttons">
          <button className="btn outline small">Change account owner</button>
          <button className="btn outline small">Delegate permissions</button>
        </div>
      </div>

      <div className="site-table-wrapper">
        <table className="site-table">
          <thead>
            <tr>
              <th>Id</th>
              <th>Site name</th>
              <th>Tracking</th>
              <th>2FA Required</th>
              <th>Plan</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>5283520</td>
              <td className="link">https://www.personalizedhealthrx.com</td>
              <td>
                <span className="tracking-active">✔ Collecting data</span>
                <div>
                  <a href="#" className="tracking-link">
                    View tracking code
                  </a>
                </div>
              </td>
              <td>
                <input type="checkbox" />
              </td>
              <td>
                <span className="badge business">Observe: BUSINESS</span>
                <span className="badge basic">Ask: BASIC</span>
              </td>
              <td className="actions">
                <button className="btn outline small">Change Plan</button>
                <button className="btn ghost small">⚙</button>
                <button className="btn ghost small">⟳</button>
                <button className="btn danger small">✖</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
