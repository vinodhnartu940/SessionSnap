const Website = require("../models/Website");
const Counter = require("../models/Counter");
const mongoose = require("mongoose");

exports.getSnippet = async (req, res) => {
  const { siteId } = req.params;
  const userId = req.user._id;

  try {
    const website = await Website.findOne({ userId, siteId });
    if (!website) return res.status(404).json({ error: "Website not found" });

    const YOUR_DOMAIN = process.env.YOUR_DOMAIN || "https://yourdomain.com";

    const snippet = `<!-- Tracking Code for ${website.url} --> 
  <script>
  (function(h, d, sUrl, objName) {
    h[objName] = h[objName] || function() {
      (h[objName].q = h[objName].q || []).push(arguments);
    };
    const script = d.createElement("script");
    script.src = sUrl;
    script.async = true;
    const firstScript = d.getElementsByTagName("script")[0];
    firstScript.parentNode.insertBefore(script, firstScript);
    h[objName]("init", { siteId: '${siteId}' });
  })(window, document, "${YOUR_DOMAIN}", "ss");
</script>`;

    res.setHeader("Content-Type", "text/plain");
    res.json(snippet);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

exports.getDomains = async (req, res) => {
  try {
    const userId = req.user._id;

    const websites = await Website.find({ userId });

    res.json(websites);
  } catch (error) {
    console.error("Error fetching domains:", error);
    res.status(500).json({ message: "Failed to fetch domains" });
  }
};

exports.validateDomain = async (req, res) => {
  try {
    const { domain, siteId } = req.body;
    if (!domain || !siteId)
      return res.status(400).json({ error: "Missing fields" });

    // Normalize domain (remove www)
    const normalizedDomain = domain.replace(/^www\./, "").toLowerCase();

    // Find domain + siteId
    const site = await Website.findOne({ url: normalizedDomain, siteId });

    if (site) {
      return res.json({ allowed: true });
    } else {
      return res.json({ allowed: false });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.addSite = async (req, res) => {
  const { name, url, industry } = req.body;
  const userId = req.user._id;

  try {
    // Check if the site already exists
    const siteExist = await Website.findOne({ userId, url });
    if (siteExist) {
      return res.status(400).json({ error: "Site already exists!" });
    }

    // Atomically increment and get the next siteId (starting from 100000)
    const counter = await Counter.findOneAndUpdate(
      { _id: "siteId" },
      { $inc: { seq: 1 } },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
        default: { seq: 100000 }, // Initialize with 100000 if new
      }
    );

    const site = new Website({
      userId,
      name,
      url,
      industry,
      siteId: counter.seq,
    });

    await site.save();
    return res.json({ status: true, site });
  } catch (error) {
    console.error("Error adding site:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
