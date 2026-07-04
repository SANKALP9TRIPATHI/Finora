const Portfolio =
require("../models/Portfolio");

const Transaction =
require("../models/Transaction");

const {
  getStockQuote
} = require(
  "../services/stockService"
);

const getDashboardSummary =
async (req, res) => {

  try {

    const portfolios =
      await Portfolio.find({
        userId:
          req.user._id
      });

    const portfolioIds =
      portfolios.map(
        p => p._id
      );

    const transactions =
      await Transaction.find({
        portfolioId: {
          $in:
            portfolioIds
        }
      });

    const holdings = {};

    transactions.forEach(
      tx => {

        const symbol =
          tx.symbol.toUpperCase();

        if (
          !holdings[symbol]
        ) {

          holdings[symbol] = {
            quantity: 0,
            totalBuyQty: 0,
            totalBuyValue: 0
          };

        }

        if (
          tx.type === "BUY"
        ) {

          holdings[
            symbol
          ].quantity +=
            tx.quantity;

          holdings[
            symbol
          ].totalBuyQty +=
            tx.quantity;

          holdings[
            symbol
          ].totalBuyValue +=
            tx.quantity *
            tx.price;

        } else {

          holdings[
            symbol
          ].quantity -=
            tx.quantity;

        }

      }
    );

    let invested = 0;
    let currentValue = 0;

    const activeHoldings =
      Object.entries(
        holdings
      ).filter(
        ([_, h]) =>
          h.quantity > 0
      );

    const quotes =
      await Promise.all(
        activeHoldings.map(
          async (
            [symbol]
          ) => ({
            symbol,
            quote:
              await getStockQuote(
                symbol
              )
          })
        )
      );

    activeHoldings.forEach(
      (
        [symbol, h],
        index
      ) => {

        const avgCost =
          h.totalBuyValue /
          h.totalBuyQty;

        invested +=
          avgCost *
          h.quantity;

        currentValue +=
          quotes[index]
            .quote.c *
          h.quantity;

      }
    );

    const profitLoss =
      currentValue -
      invested;

    res.json({

      totalPortfolios:
        portfolios.length,

      totalHoldings:
        activeHoldings.length,

      invested:
        Number(
          invested.toFixed(
            2
          )
        ),

      currentValue:
        Number(
          currentValue.toFixed(
            2
          )
        ),

      profitLoss:
        Number(
          profitLoss.toFixed(
            2
          )
        )

    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message
    });

  }

};

module.exports = {
  getDashboardSummary
};