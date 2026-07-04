const Transaction = require(
  "../models/Transaction"
);

const Portfolio = require(
  "../models/Portfolio"
);
// const verifyPortfolioOwnership =
// async (portfolioId, userId) => {

//   return await Portfolio.findOne({
//     _id: portfolioId,
//     userId
//   });

// };
const {
  verifyPortfolioOwnership
} = require(
  "../utils/portfolioUtils"
);
const getHoldings = async (
  req,
  res
) => {

  try {

    const portfolio =
      await verifyPortfolioOwnership(
        req.params.portfolioId,
        req.user._id
      );

    if (!portfolio) {
      return res.status(404).json({
        message:
          "Portfolio not found"
      });
    }

    const transactions =
      await Transaction.find({
        portfolioId:
          req.params.portfolioId
      });

    const holdings = {};

    transactions.forEach(tx => {

      const symbol =
        tx.symbol.toUpperCase();

      if (!holdings[symbol]) {

        holdings[symbol] = {
          symbol,
          quantity: 0,
          totalBuyValue: 0,
          totalBuyQty: 0
        };

      }

      if (tx.type === "BUY") {

        holdings[symbol].quantity +=
          tx.quantity;

        holdings[symbol].totalBuyValue +=
          tx.quantity * tx.price;

        holdings[symbol].totalBuyQty +=
          tx.quantity;

      } else {

        holdings[symbol].quantity -=
          tx.quantity;

      }

    });

    const result =
      Object.values(holdings)
      .filter(h => h.quantity > 0)
      .map(h => ({
        symbol: h.symbol,

        quantity: h.quantity,

        invested:
          h.totalBuyValue,

        avgCost:
          Number(
            (
              h.totalBuyValue /
              h.totalBuyQty
            ).toFixed(2)
          )
      }));

    res.json(result);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};
module.exports = {
  getHoldings
};