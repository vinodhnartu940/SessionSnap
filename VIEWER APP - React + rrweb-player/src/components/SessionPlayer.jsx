// import { useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import rrwebPlayer from "rrweb-player";
// import "rrweb-player/dist/style.css";

// export default function SessionPlayer() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   useEffect(() => {
//     ;
//     const loadSession = async () => {
//       const res = await fetch(`http://localhost:5000/api/record/${id}`);
//       const data = await res.json();

//       if (!data.events || data.events.length < 2) {
//         alert("This session is incomplete and cannot be replayed.");
//         return;
//       }

//       // ✅ Clean container before reinitializing
//       const container = document.getElementById("player-container");
//       container.innerHTML = "";

//       new rrwebPlayer({
//         target: container,
//         props: {
//           events: data.events,
//           autoPlay: true,
//         },
//       });
//     };

//     loadSession();
//   }, [id]);

//   return (
//     <div className="player-page">
//       <button
//         className="back-btn"
//         onClick={() => navigate("/dashboard/sessions")}
//       >
//         ⬅ Back
//       </button>
//       <div id="player-container" className="player-box"></div>
//     </div>
//   );
// }

// import React, { useEffect, useRef, useState } from "react";
// import rrwebPlayer from "rrweb-player";
// import "rrweb-player/dist/style.css";
// import { useParams, useNavigate } from "react-router-dom";

// export default function SessionPlayer() {
//   const { id } = useParams();
//   const playerRef = useRef(null);
//   const [events, setEvents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetch(`http://localhost:5000/api/record/${id}`)
//       .then((res) => res.json())
//       .then((data) => {
//         setEvents(data.events || []);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Failed to fetch session:", err);
//         setLoading(false);
//       });
//   }, [id]);

//   useEffect(() => {
//     if (events.length && playerRef.current) {
//       playerRef.current.innerHTML = "";
//       new rrwebPlayer({
//         target: playerRef.current,
//         props: {
//           events,
//           UNSAFE_replayCanvas: true,
//         },
//       });
//     }
//   }, [events]);

//   return (
//     <div className="p-6 max-w-7xl mx-auto font-sans bg-gray-50 min-h-screen text-gray-800 animate-fade-in">
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-3xl font-bold">▶ Session Playback</h1>
//         <button
//           onClick={() => navigate(-1)}
//           className="text-sm bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-1.5 rounded-full transition"
//         >
//           ← Back to Sessions
//         </button>
//       </div>

//       {loading ? (
//         <div className="text-center py-20 text-gray-500">
//           Loading session...
//         </div>
//       ) : events.length ? (
//         <div className="bg-white border border-gray-200 rounded-xl shadow p-4 overflow-auto">
//           <div ref={playerRef} />
//         </div>
//       ) : (
//         <div className="text-center py-20 text-gray-500">
//           No recording data found for this session.
//         </div>
//       )}
//     </div>
//   );
// }

// import React, { useEffect, useRef, useState } from "react";
// import rrwebPlayer from "rrweb-player";
// import "rrweb-player/dist/style.css";
// import { useParams, useNavigate } from "react-router-dom";
// import { ArrowLeft } from "lucide-react";

// export default function SessionPlayer() {
//   const { id } = useParams();
//   const playerRef = useRef(null);
//   const [events, setEvents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetch(`http://localhost:5000/api/record/${id}`)
//       .then((res) => {
//         if (!res.ok) throw new Error("Failed to load session");
//         return res.json();
//       })
//       .then((data) => {
//         setEvents(data.events || []);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Session fetch error:", err);
//         setError(true);
//         setLoading(false);
//       });
//   }, [id]);

//   useEffect(() => {
//     if (events.length && playerRef.current) {
//       playerRef.current.innerHTML = "";
//       new rrwebPlayer({
//         target: playerRef.current,
//         props: {
//           events,
//         },
//       });
//     }
//   }, [events]);

//   return (
//     <div className="p-4 md:p-6 max-w-7xl mx-auto font-sans bg-gray-50 min-h-screen text-gray-800">
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl md:text-3xl font-semibold">
//           ▶ Session Playback
//         </h1>
//         <button
//           onClick={() => navigate(-1)}
//           className="flex items-center gap-2 text-sm bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-full transition-all"
//         >
//           <ArrowLeft size={16} />
//           Back
//         </button>
//       </div>

//       {loading ? (
//         <div className="flex justify-center items-center h-[300px]">
//           <div className="animate-spin rounded-full h-10 w-10 border-4 border-gray-300 border-t-blue-500" />
//         </div>
//       ) : error ? (
//         <div className="text-center py-20 text-red-500">
//           ❌ Failed to load session. Please try again later.
//         </div>
//       ) : events.length ? (
//         <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-4 md:p-6 overflow-auto">
//           <div ref={playerRef} className="max-w-full" />
//         </div>
//       ) : (
//         <div className="text-center py-20 text-gray-500">
//           ⚠ No recording data found for this session.
//         </div>
//       )}
//     </div>
//   );
// }
import React, { useEffect, useRef, useState } from "react";
import rrwebPlayer from "rrweb-player";
import "rrweb-player/dist/style.css";
import { useParams, useNavigate } from "react-router";

export default function SessionPlayer() {
  const { id } = useParams();
  const playerRef = useRef(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSession = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`http://localhost:5000/api/record/${id}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setEvents(data.events || []);
      } catch (err) {
        console.error("Failed to fetch session:", err);
        setError(
          "Failed to load session recording. The session may not exist or the server is unavailable."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSession();
  }, [id]);

  useEffect(() => {
    if (events.length && playerRef.current) {
      // Clean up previous player instance if exists
      while (playerRef.current.firstChild) {
        playerRef.current.removeChild(playerRef.current.firstChild);
      }

      const player = new rrwebPlayer({
        target: playerRef.current,
        props: {
          events,
          width: isFullscreen
            ? window.innerWidth
            : Math.min(1200, window.innerWidth - 80),
          height: isFullscreen
            ? window.innerHeight
            : Math.min(700, window.innerHeight * 0.65),
          showController: true,
          mouseTail: true,
          autoPlay: false,
          speedOption: [0.25, 0.5, 1, 2, 4, 8],
          triggerFocus: false,
          insertStyleRules: [
            `.rr-controller { background: rgba(0, 0, 0, 0.85) !important; }`,
            `.rr-player__frame { background: white !important; }`,
            `.rr-progress { background: rgba(255, 255, 255, 0.2) !important; }`,
            `.rr-progress__step { background: #4f46e5 !important; }`,
          ],
        },
      });

      return () => {
        player.$destroy();
      };
    }
  }, [events, isFullscreen]);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    if (!isFullscreen) {
      document.documentElement.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
    }
  };

  const formatDuration = (ms) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  return (
    <div
      className={`font-sans text-gray-900 antialiased ${
        isFullscreen
          ? "fixed inset-0 bg-black z-50 p-0"
          : "bg-gray-50 min-h-screen"
      }`}
    >
      {/* Header */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 class="text-3xl font-extrabold text-gray-900 tracking-tight">
            🎥 Session Playback
          </h1>
          <p class="text-sm text-gray-500 mt-1">
            Session ID:{" "}
            <span class="font-mono bg-gray-100 px-2 py-1 rounded">
              385bb2b03f7b
            </span>
          </p>
        </div>
        <button
          class="flex items-center gap-1 text-sm bg-white hover:bg-gray-100 text-gray-700 px-4 py-2 rounded-lg border border-gray-300 transition-all shadow-sm hover:shadow-md"
          onClick={() => navigate("/dashboard/sessions")}
        >
          <svg
            class="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            ></path>
          </svg>
          Back
        </button>
      </header>

      {/* Main Content */}
      <main
        className={`${
          isFullscreen
            ? "h-full"
            : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6"
        }`}
      >
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative w-16 h-16 mb-6">
              <div className="absolute inset-0 rounded-full border-4 border-indigo-100"></div>
              <div className="absolute inset-0 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin"></div>
            </div>
            <p className="text-gray-600 font-medium">
              Loading session recording...
            </p>
            <p className="text-sm text-gray-500 mt-1">This may take a moment</p>
          </div>
        ) : error ? (
          <div className="max-w-md mx-auto text-center py-16 px-4">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-50 rounded-full mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-red-500"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Unable to load session
            </h3>
            <p className="text-gray-600 mb-6">{error}</p>
            <div className="flex justify-center space-x-3">
              <button
                onClick={() => window.location.reload()}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
              >
                Retry
              </button>
              <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
              >
                Back to sessions
              </button>
            </div>
          </div>
        ) : events.length ? (
          <div
            className={`bg-white rounded-xl overflow-hidden ${
              isFullscreen ? "h-full" : "shadow-md border border-gray-200"
            }`}
          >
            {/* Player Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
              <div className="flex items-center space-x-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                  Recording
                </span>
                <span className="text-sm text-gray-600">
                  {new Date(events[0].timestamp).toLocaleDateString()} •{" "}
                  {new Date(events[0].timestamp).toLocaleTimeString()}
                </span>
              </div>
              <div className="text-sm text-gray-600">
                {formatDuration(
                  events[events.length - 1].timestamp - events[0].timestamp
                )}
              </div>
            </div>

            {/* Player Container */}
            <div
              ref={playerRef}
              className={`${isFullscreen ? "h-[calc(100%-49px)]" : "w-full"}`}
            />
          </div>
        ) : (
          <div className="max-w-md mx-auto text-center py-16 px-4">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-50 rounded-full mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-gray-400"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v8a2 2 0 01-2 2h-2a2 2 0 01-2-2V6z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No recording available
            </h3>
            <p className="text-gray-600 mb-6">
              This session doesn't contain any recorded events.
            </p>
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
            >
              Back to sessions
            </button>
          </div>
        )}

        {/* Session Metadata - Only shown when not in fullscreen */}
        {!isFullscreen && events.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-indigo-500 rounded-md p-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Session Duration
                    </dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-semibold text-gray-900">
                        {formatDuration(
                          events[events.length - 1].timestamp -
                            events[0].timestamp
                        )}
                      </div>
                    </dd>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-indigo-500 rounded-md p-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Total Events
                    </dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-semibold text-gray-900">
                        {events.length.toLocaleString()}
                      </div>
                    </dd>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-indigo-500 rounded-md p-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Recorded At
                    </dt>
                    <dd className="text-base font-medium text-gray-900">
                      {new Date(events[0].timestamp).toLocaleString()}
                    </dd>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Fullscreen close button */}
      {isFullscreen && (
        <button
          onClick={toggleFullscreen}
          className="fixed top-4 right-4 p-2 rounded-full bg-black bg-opacity-50 text-white hover:bg-opacity-75 transition-colors"
          aria-label="Exit fullscreen"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
