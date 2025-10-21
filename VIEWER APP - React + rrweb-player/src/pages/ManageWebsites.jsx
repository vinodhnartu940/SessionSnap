import React, { useEffect, useState } from "react";
import styles from "../styles/ManageWebsites.module.css";

const industries = [
  "E-Commerce",
  "Healthcare",
  "Finance",
  "Education",
  "Technology",
  "Other",
];

const ManageWebsites = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [trackingModalOpen, setTrackingModalOpen] = useState(false);
  const [selectedSite, setSelectedSite] = useState(null);
  const [sites, setSites] = useState([]);
  const [code, setCode] = useState(null);
  const [formData, setFormData] = useState({
    siteName: "",
    siteURL: "",
    industry: "",
  });
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("tag");

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchDomains();
  }, []);

  const fetchDomains = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/website/getdomains", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      setSites(data);
    } catch (error) {
      console.error("Error fetching domains:", error);
    }
  };

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  const openTrackingModal = async (site) => {
    const res = await fetch(
      `http://localhost:5000/api/website/${site.siteId}/code`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    const data = await res.json();
    setCode(data);
    setSelectedSite(site);
    setTrackingModalOpen(true);
    setCopied(false);
    setActiveTab("tag");
  };

  const closeTrackingModal = () => {
    setTrackingModalOpen(false);
    setSelectedSite(null);
  };

  const copyToClipboard = () => {
    const trackingCode = document.getElementById("trackingCodeText").innerText;
    navigator.clipboard.writeText(trackingCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { siteName, siteURL, industry } = formData;
    if (!siteName.trim() || !siteURL.trim() || !industry) return;

    try {
      const body = {
        name: siteName,
        url: siteURL,
        industry: industry,
      };
      const res = await fetch("http://localhost:5000/api/website/addSite", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      const newEntry = await res.json();

      if (!res.ok) throw new Error(newEntry.error || "Failed to add domain");

      //setSites((prev) => [...prev, newEntry]);
      fetchDomains();
      setFormData({ siteName: "", siteURL: "", industry: "" });
      closeModal();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleModalClick = (e, modalType) => {
    const modalClass =
      modalType === "add" ? styles.modal : styles.trackingModal;
    if (e.target.classList.contains(modalClass)) {
      modalType === "add" ? closeModal() : closeTrackingModal();
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    };
    return date.toLocaleString("en-GB", options).replace(",", "");
  };

  return (
    <div className={styles.container}>
      {sites.length === 0 && (
        <header className={styles.header}>
          <h1>Manage Websites</h1>
          <button onClick={openModal}>+ Add Website</button>
        </header>
      )}

      {/* Add Website Modal */}
      <div
        className={`${styles.modal} ${modalOpen ? styles.show : ""}`}
        onClick={(e) => handleModalClick(e, "add")}
      >
        <div className={styles.modalContent}>
          <span className={styles.close} onClick={closeModal}>
            &times;
          </span>
          <h2>Add New Website</h2>
          <form onSubmit={handleSubmit} className={styles.managewebsite_form}>
            <label htmlFor="siteName">
              Site Name <span style={{ color: "red" }}>*</span>
            </label>
            <input
              type="text"
              id="siteName"
              placeholder="e.g. My Website"
              value={formData.siteName}
              onChange={handleChange}
              required
            />

            <label htmlFor="siteURL">
              Site URL <span style={{ color: "red" }}>*</span>
            </label>
            <input
              type="url"
              id="siteURL"
              placeholder="e.g. https://www.example.com"
              value={formData.siteURL}
              onChange={handleChange}
              required
            />
            <small>Input your site's main URL (including https://)</small>

            <label htmlFor="industry">
              Industry / Sector <span style={{ color: "red" }}>*</span>
            </label>
            <select
              id="industry"
              value={formData.industry}
              onChange={handleChange}
              required
            >
              <option value="">Select an Industry</option>
              {industries.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>

            <button type="submit">Submit</button>
          </form>
        </div>
      </div>

      {/* Tracking Code Modal */}
      <div
        className={`${styles.trackingModal} ${
          trackingModalOpen ? styles.show : ""
        }`}
        onClick={(e) => handleModalClick(e, "tracking")}
      >
        <div
          className={styles.modalContent}
          style={{ maxWidth: "700px", color: "none" }}
        >
          <span className={styles.close} onClick={closeTrackingModal}>
            &times;
          </span>

          <div className={styles.tabs}>
            <button
              className={`${styles.tag_style} ${
                activeTab === "tag" ? styles.activeTab : ""
              }`}
              onClick={() => setActiveTab("tag")}
            >
              Tag
            </button>
          </div>

          <div className={styles.siteIdContainer}>
            <span>Site ID: {selectedSite?.siteId}</span>
          </div>

          <div className={styles.trackingInfo}>
            <p>
              This tag is unique to <strong>{selectedSite?.url}</strong>
            </p>
            <p>
              Paste the tag into the <code>&lt;head&gt;</code> of every page you
              wish to track users and collect feedback.
            </p>
          </div>

          <div className={styles.trackingCodeContainer}>
            <div className={styles.codeWrapper}>
              <div className={styles.lineNumbers}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((num) => (
                  <span key={num}>{num}</span>
                ))}
              </div>
              <div className={styles.codeContent}>
                <pre className={styles.trackingCode} id="trackingCodeText">
                  {/* {`<!-- Tracking Code for ${selectedSite?.url} --> ${code}
`} */}
                  {code}
                </pre>
                <button onClick={copyToClipboard} className={styles.copyButton}>
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>
          </div>

          <div className={styles.helpLink}>
            <a href="#" target="_blank" rel="noopener noreferrer">
              Need help installing the tag? Get help
            </a>
          </div>
        </div>
      </div>

      {/* Table */}
      <section className={styles.tableSection}>
        <h2>Saved Websites</h2>
        <table>
          <thead>
            <tr>
              <th>Site ID</th>
              <th>Site Name</th>
              <th>URL</th>
              <th>Industry</th>
              <th>Installation Status</th>
              <th>Plan Type</th>
              <th>Date Added</th>
            </tr>
          </thead>
          <tbody>
            {sites.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  style={{ textAlign: "center", padding: "20px" }}
                >
                  No websites added yet.
                </td>
              </tr>
            ) : (
              sites.map(
                ({
                  siteId,
                  name,
                  url,
                  industry,
                  installationStatus,
                  planType,
                  createdAt,
                }) => (
                  <tr key={siteId}>
                    <td>{siteId}</td>
                    <td>{name}</td>
                    <td>
                      <a href={url} target="_blank" rel="noopener noreferrer">
                        {url}
                      </a>
                      <div
                        className={styles.trackingLink}
                        onClick={() => openTrackingModal({ siteId, name, url })}
                      >
                        Get Tracking Code
                      </div>
                    </td>
                    <td>{industry}</td>
                    <td>{installationStatus ? "Active" : "Inactive"}</td>
                    <td>{planType}</td>
                    <td>{formatDate(createdAt)}</td>
                  </tr>
                )
              )
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default ManageWebsites;
