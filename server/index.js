require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
//const sessionRoutes = require("./routes/sessions");
const authRoutes = require("./routes/auth");
const websiteRoutes = require("./routes/websiteRoutes");
const sessionRoutes = require("./routes/sessionRoutes");
const recordRoutes = require("./routes/recordRoutes");
const eventRoutes = require("./routes/eventRoutes");
const userRoutes = require("./routes/userInfo");
const cookieParser = require("cookie-parser");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./utils/swagger");

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173", // your React app URL
    credentials: true, // allow sending cookies
  })
);
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use(cookieParser());
app.set("trust proxy", true);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err));

//app.use("/api/sessions", sessionRoutes);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/auth", authRoutes);
app.use("/api/website", websiteRoutes);
app.use("/api/session", sessionRoutes);
app.use("/api/record", recordRoutes);
app.use("/api/event", eventRoutes);
app.use("/api/user", userRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
