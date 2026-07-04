const express = require(
  "express"
);

const {
  getQuote
} = require(
  "../controllers/stockController"
);

const router =
  express.Router();

router.get(
  "/:symbol",
  getQuote
);

module.exports = router;