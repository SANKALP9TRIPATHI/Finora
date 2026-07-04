const express = require("express");
const dotenv = require("dotenv");
const cors =  require("cors");
const connectDB = require("./config/db");
const portfolioRoutes = require("../backend/routes/portfolioRoutes");
const transactionRoutes = require("./routes/transactionRoutes");
const holdingRoutes = require("./routes/holdingRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const stockRoutes = require("./routes/stockRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const watchlistRoutes = require("./routes/watchlistRoutes");
dotenv.config();
connectDB();
const app = express();
app.use(cors());
app.use(express.json());
app.get("/",(req,res) => {
    res.json({
        message: " Finora API Running"
    });
});

const PORT = process.env.PORT || 5500;

app.listen(PORT,() => {
    console.log(`Server running on port ${PORT}`);
})
const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/portfolios", portfolioRoutes);
app.use("/api/transactions",transactionRoutes);
app.use("/api/holdings",holdingRoutes);
app.use("/api/dashboard",dashboardRoutes);
app.use("/api/stocks",stockRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/watchlist", watchlistRoutes);