require("dotenv").config({ path: __dirname + "/.env", quiet: true });
const path = require("path");
const express = require("express");
const cors = require("cors");
const db = require("./config/database");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is missing. Copy .env.example to .env");
  process.exit(1);
}

const app = express();
// Allow the VS Code Live Server address too
app.use(cors({ origin: ["http://localhost:5500", "http://127.0.0.1:5500"] }));
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api", notFound);

// The backend also serves the website
app.use(express.static(path.join(__dirname, "..", "frontend")));
app.use(errorHandler);

const port = process.env.PORT || 3000;
app.listen(port, async () => {
  console.log(`Website running at http://localhost:${port}`);
  try {
    await db.query("SELECT 1");
    console.log("MySQL connected");
  } catch (err) {
    console.error("MySQL connection FAILED:", err.code || err.message);
  }
});
