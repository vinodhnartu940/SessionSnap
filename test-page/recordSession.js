// recordSession.js
(function () {
  if (window.__sessionSnapRecording) return;
  window.__sessionSnapRecording = true;

  // Wait until rrweb and localforage are loaded (loaded from CDN below)
  function loadScript(src) {
    return new Promise((res) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = res;
      document.head.appendChild(s);
    });
  }

  Promise.all([
    loadScript("https://cdn.jsdelivr.net/npm/rrweb@latest/dist/rrweb.min.js"),
    loadScript(
      "https://cdn.jsdelivr.net/npm/localforage/dist/localforage.min.js"
    ),
  ]).then(() => {
    const store = localforage.createInstance({ name: "SessionSnapStore" });
    let events = [];
    let index = 0;
    let stopFn = null;

    function startRecording() {
      store.clear().then(() => {
        stopFn = rrweb.record({
          emit(event) {
            events.push(event);
            store.setItem(String(index++), event);
          },
        });
        console.log("SessionSnap recording started");
      });
    }

    async function stopAndUpload() {
      if (stopFn) stopFn();
      console.log("SessionSnap recording stopped");

      let allEvents = [];
      await store.iterate((value) => {
        allEvents.push(value);
      });

      if (allEvents.length < 2) {
        console.warn("Not enough activity to save the session.");
        return;
      }

      const title = "Auto Session " + new Date().toISOString();

      fetch("http://localhost:5000/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, events: allEvents }),
      })
        .then(() => {
          console.log("SessionSnap uploaded successfully");
        })
        .catch((err) => {
          console.error("SessionSnap upload failed", err);
        });
    }

    startRecording();

    window.addEventListener("beforeunload", stopAndUpload);
    setTimeout(stopAndUpload, 60000);
  });
})();
