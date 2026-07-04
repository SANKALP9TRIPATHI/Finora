const {getStockQuote} = require("../services/stockService");
const getQuote =
async (req, res) => {

  try {

    const quote =
      await getStockQuote(
        req.params.symbol
      );

    res.json({
      symbol:
        req.params.symbol
          .toUpperCase(),

      currentPrice:
        quote.c,

      change:
        quote.d,

      percentChange:
        quote.dp
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};
module.exports = {getQuote};