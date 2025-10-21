// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function SessionList() {
//   const [sessions, setSessions] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchSessions();
//   }, []);

//   // const fetchSessions = () => {
//   //   fetch("http://localhost:5000/api/sessions/my-sessions",)
//   //     .then((res) => res.json())
//   //     .then((data) => setSessions(data));
//   // };

//   const fetchSessions = () => {
//     ;
//     const token = localStorage.getItem("token"); // or wherever you store your token

//     fetch("http://localhost:5000/api/record/getRecords", {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`, // Pass the token here
//       },
//     })
//       .then((res) => {
//         if (!res.ok) {
//           throw new Error("Failed to fetch sessions");
//         }
//         return res.json();
//       })
//       .then((data) => {
//         console.log(data);
//         setSessions(data);
//       })
//       .catch((error) => {
//         console.error("Error fetching sessions:", error);
//       });
//   };

//   const formatDate = (isoString) => {
//     const options = { year: "numeric", month: "short", day: "numeric" };
//     return new Date(isoString).toLocaleDateString(undefined, options);
//   };

//   const deleteSession = async (id) => {
//     const confirmDelete = window.confirm(
//       "Are you sure you want to delete this session?"
//     );
//     if (!confirmDelete) return;

//     try {
//       const res = await fetch(`http://localhost:5000/api/sessions/${id}`, {
//         method: "DELETE",
//       });

//       const result = await res.json();
//       if (res.ok) {
//         alert("Session deleted successfully!");
//         fetchSessions(); // Refresh the session list
//       } else {
//         alert(result.message || "Failed to delete session.");
//       }
//     } catch (error) {
//       console.error("Error deleting session:", error);
//       alert("An error occurred while deleting the session.");
//     }
//   };

//   return (
//     <div className="session-list wow-card">
//       <h2 className="section-heading">📼 Your Recorded Sessions</h2>
//       <div className="responsive-table">
//         <table>
//           <thead>
//             <tr>
//               <th>S.No</th>
//               <th>Title</th>
//               <th>Created Date</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {sessions?.map((session, index) => (
//               <tr key={session._id}>
//                 <td>{index + 1}</td>
//                 <td>{session.title}</td>
//                 <td>{formatDate(session.createdAt || session.date)}</td>
//                 <td style={{ textAlign: "center" }}>
//                   <button
//                     className="play-btn"
//                     onClick={() => navigate(`/session/${session.sessionId}`)}
//                   >
//                     ▶ Play
//                   </button>
//                   <button
//                     className="delete-btn"
//                     onClick={() => deleteSession(session._id)}
//                   >
//                     ❌ Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function EnhancedSessionList() {
//   const [sessions, setSessions] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchSessions();
//   }, []);

//   const fetchSessions = async () => {
//     const token = localStorage.getItem("token");
//     try {
//       const res = await fetch("http://localhost:5000/api/record/getRecords", {
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//       });
//       if (!res.ok) throw new Error("Failed to fetch sessions");
//       const data = await res.json();
//       setSessions(data);
//     } catch (error) {
//       console.error("Error fetching sessions:", error);
//     }
//   };

//   const deleteSession = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this session?"))
//       return;
//     try {
//       const res = await fetch(`http://localhost:5000/api/sessions/${id}`, {
//         method: "DELETE",
//       });
//       const result = await res.json();
//       if (res.ok) {
//         fetchSessions();
//       } else {
//         alert(result.message || "Failed to delete session.");
//       }
//     } catch (error) {
//       console.error("Error deleting session:", error);
//       alert("An error occurred while deleting the session.");
//     }
//   };

//   const formatDate = (isoString) => {
//     return new Date(isoString).toLocaleDateString(undefined, {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     });
//   };

//   const getCountryFlag = (code) =>
//     code
//       ? `https://flagcdn.com/24x18/${code.toLowerCase()}.png`
//       : "https://flagcdn.com/24x18/in.png";

//   const filteredSessions = !searchTerm
//     ? sessions
//     : sessions.filter((session) =>
//         session.title?.toLowerCase().includes(searchTerm.toLowerCase())
//       );

//   return (
//     <div className="p-6 max-w-screen-xl mx-auto font-sans bg-gray-50 text-gray-800 animate-fade-in">
//       <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
//         <h1 className="text-3xl font-bold tracking-tight">
//           🎥 Session Insights
//         </h1>
//         <input
//           type="text"
//           placeholder="🔍 Search sessions..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="px-5 py-2 border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 w-full md:w-72"
//         />
//       </div>

//       <div className="overflow-x-auto bg-white shadow rounded-xl border border-gray-200">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-100 text-gray-700 text-sm uppercase tracking-wide">
//             <tr>
//               <th className="px-4 py-3 text-left">#</th>
//               <th className="px-4 py-3 text-left">Play</th>
//               <th className="px-4 py-3 text-left">Title</th>
//               <th className="px-4 py-3 text-left">Date</th>
//               <th className="px-4 py-3 text-left">User</th>
//               <th className="px-4 py-3 text-left">Country</th>
//               <th className="px-4 py-3 text-left">Browser</th>
//               <th className="px-4 py-3 text-left">Device</th>
//               <th className="px-4 py-3 text-left">OS</th>
//               <th className="px-4 py-3 text-left">Relevance</th>
//               <th className="px-4 py-3 text-left">Frustration</th>
//               <th className="px-4 py-3 text-left">Engagement</th>
//               <th className="px-4 py-3 text-left">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="text-sm divide-y divide-gray-100">
//             {filteredSessions.map((session, index) => (
//               <tr key={session._id} className="hover:bg-gray-100">
//                 <td className="px-4 py-3 font-medium">{index + 1}</td>
//                 <td className="px-4 py-3">
//                   <button
//                     onClick={() => navigate(`/session/${session.sessionId}`)}
//                     className="bg-blue-500 text-white px-3 py-1 rounded-full shadow hover:bg-blue-600 transition"
//                   >
//                     ▶ Play
//                   </button>
//                 </td>
//                 <td className="px-4 py-3 font-semibold whitespace-nowrap">
//                   {session.title}
//                 </td>
//                 <td className="px-4 py-3">{formatDate(session.createdAt)}</td>
//                 <td className="px-4 py-3">{session.user || "Anonymous"}</td>
//                 <td className="px-4 py-3 flex items-center gap-2">
//                   <img
//                     src={getCountryFlag(session.country)}
//                     alt="flag"
//                     className="w-5 h-4 rounded border"
//                   />
//                   <span>{session.country || "IN"}</span>
//                 </td>
//                 <td className="px-4 py-3">{session.browser || "Chrome"}</td>
//                 <td className="px-4 py-3">{session.device || "Desktop"}</td>
//                 <td className="px-4 py-3">{session.os || "Windows"}</td>
//                 <td className="px-4 py-3">
//                   <span className="bg-green-50 text-green-700 px-2 py-0.5 rounded-full text-xs font-medium">
//                     {session.relevance || "High"}
//                   </span>
//                 </td>
//                 <td className="px-4 py-3">
//                   <span className="bg-red-50 text-red-700 px-2 py-0.5 rounded-full text-xs font-medium">
//                     {session.frustration || "Low"}
//                   </span>
//                 </td>
//                 <td className="px-4 py-3">
//                   <span className="bg-yellow-50 text-yellow-800 px-2 py-0.5 rounded-full text-xs font-medium">
//                     {session.engagement || "72%"}
//                   </span>
//                 </td>
//                 <td className="px-4 py-3 space-x-2">
//                   <button
//                     onClick={() => deleteSession(session._id)}
//                     className="bg-red-500 text-white px-3 py-1 rounded-full shadow hover:bg-red-600 transition"
//                   >
//                     ❌ Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//             {filteredSessions.length === 0 && (
//               <tr>
//                 <td colSpan="13" className="text-center py-10 text-gray-400">
//                   😕 No sessions found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router";

// Dropdown component for actions
function ActionsDropdown({ onDelete }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="text-gray-600 hover:text-black text-xl px-2"
      >
        ⋮
      </button>
      {open && (
        <div className="absolute right-0 mt-1 w-28 origin-top-right bg-white border border-gray-200 rounded shadow-lg z-50">
          <button
            onClick={() => {
              setOpen(false);
              onDelete();
            }}
            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-100"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

export default function EnhancedSessionList() {
  const [sessions, setSessions] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch("http://localhost:5000/api/record/getRecords", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error("Failed to fetch sessions");
      const data = await res.json();
      setSessions(data);
    } catch (error) {
      console.error("Error fetching sessions:", error);
    }
  };

  const deleteSession = async (id) => {
    if (!window.confirm("Are you sure you want to delete this session?"))
      return;
    try {
      const res = await fetch(`http://localhost:5000/api/sessions/${id}`, {
        method: "DELETE",
      });
      const result = await res.json();
      if (res.ok) {
        fetchSessions();
      } else {
        alert(result.message || "Failed to delete session.");
      }
    } catch (error) {
      console.error("Error deleting session:", error);
      alert("An error occurred while deleting the session.");
    }
  };

  const formatDate = (isoString) => {
    return new Date(isoString).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getCountryFlag = (code) =>
    code
      ? `https://flagcdn.com/24x18/${code.toLowerCase()}.png`
      : "https://flagcdn.com/24x18/in.png";

  const filteredSessions = !searchTerm.trim()
    ? sessions
    : sessions.filter((session) =>
        session.title?.toLowerCase().includes(searchTerm.toLowerCase())
      );

  return (
    <div className="p-6 w-full overflow-auto max-w-screen font-sans bg-gray-50 text-gray-800 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          🎥 Session Insights
        </h1>
        <input
          type="text"
          placeholder="🔍 Search sessions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-5 py-2 border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 w-full md:w-72"
        />
      </div>

      <div className="overflow-x-auto max-w-full bg-white shadow rounded-xl border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100 text-gray-700 text-sm uppercase tracking-wide">
            <tr>
              <th className="px-4 py-3 text-left">#</th>
              <th className="px-4 py-3 text-left">Play</th>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">User</th>
              <th className="px-4 py-3 text-left">Country</th>
              <th className="px-4 py-3 text-left">Browser</th>
              <th className="px-4 py-3 text-left">Device</th>
              <th className="px-4 py-3 text-left">OS</th>
              <th className="px-4 py-3 text-left">Relevance</th>
              <th className="px-4 py-3 text-left">Frustration</th>
              <th className="px-4 py-3 text-left">Engagement</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-gray-100">
            {filteredSessions.map((session, index) => (
              <tr key={session._id} className="hover:bg-gray-100">
                <td className="px-4 py-3 font-medium">{index + 1}</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => navigate(`/session/${session.sessionId}`)}
                    className="text-blue-600 hover:underline"
                  >
                    ▶ Play
                  </button>
                </td>
                <td className="px-4 py-3 font-semibold whitespace-nowrap">
                  {session.title}
                </td>
                <td className="px-4 py-3">{formatDate(session.createdAt)}</td>
                <td className="px-4 py-3">{session.user || "Anonymous"}</td>
                <td className="px-4 py-3 flex items-center gap-2">
                  <img
                    src={getCountryFlag(session.country)}
                    alt="flag"
                    className="w-5 h-4 rounded border"
                  />
                  <span>{session.country || "IN"}</span>
                </td>
                <td className="px-4 py-3">{session.browser || "Chrome"}</td>
                <td className="px-4 py-3">{session.device || "Desktop"}</td>
                <td className="px-4 py-3">{session.os || "Windows"}</td>
                <td className="px-4 py-3">
                  <span className="bg-green-50 text-green-700 px-2 py-0.5 rounded-full text-xs font-medium">
                    {session.relevance || "High"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="bg-red-50 text-red-700 px-2 py-0.5 rounded-full text-xs font-medium">
                    {session.frustration || "Low"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="bg-yellow-50 text-yellow-800 px-2 py-0.5 rounded-full text-xs font-medium">
                    {session.engagement || "72%"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <ActionsDropdown
                    onDelete={() => deleteSession(session._id)}
                  />
                </td>
              </tr>
            ))}
            {filteredSessions.length === 0 && (
              <tr>
                <td colSpan="13" className="text-center py-10 text-gray-400">
                  😕 No sessions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
