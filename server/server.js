import express from "express";
import cors from "cors";
import apiRouter from "./routes/api.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API routing
app.use("/api", apiRouter);

// Root route
app.get("/", (req, res) => {
  res.json({
    name: "PropertyReg Digital Portal API",
    version: "1.0.0",
    endpoints: [
      "/api/health",
      "/api/stats",
      "/api/properties",
      "/api/applications",
      "/api/documents",
      "/api/verify/identity",
      "/api/calculator/stamp-duty",
      "/api/certificates/:id"
    ]
  });
});

app.listen(PORT, () => {
  console.log(`[PropertyReg Backend] Server running on http://localhost:${PORT}`);
});
