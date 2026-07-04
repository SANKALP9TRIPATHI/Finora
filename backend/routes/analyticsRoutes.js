const express =
require("express");

const protect =
require(
  "../middleware/authMiddleware"
);

const {
  getPortfolioAnalytics
} = require(
  "../controllers/analyticsController"
);

const router =
  express.Router();

router.get(
  "/:portfolioId",
  protect,
  getPortfolioAnalytics
);

module.exports = router;