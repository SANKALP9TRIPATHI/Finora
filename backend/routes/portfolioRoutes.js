const express = require("express");

const protect = require(
  "../middleware/authMiddleware"
);

const {
  createPortfolio,
  getPortfolios,
  getPortfolioById,
  updatePortfolio,
  deletePortfolio
} = require(
  "../controllers/portfolioController"
);

const router = express.Router();

router
  .route("/")
  .post(protect, createPortfolio)
  .get(protect, getPortfolios);

router
  .route("/:id")
  .get(protect, getPortfolioById)
  .put(protect, updatePortfolio)
  .delete(protect, deletePortfolio);

module.exports = router;