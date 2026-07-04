const Transaction = require("../models/Transaction");
const {verifyPortfolioOwnership} = require("../utils/portfolioUtils");
const {getStockQuote} = require("../services/stockService");

const buildHoldings =
(transactions) => {

  const holdings = {};

  transactions.forEach(tx => {

    const symbol =
      tx.symbol.toUpperCase();

    if (!holdings[symbol]) {

      holdings[symbol] = {
        symbol,
        quantity: 0,
        totalBuyQty: 0,
        totalBuyValue: 0
      };

    }

    if (tx.type === "BUY") {

      holdings[symbol].quantity +=
        tx.quantity;

      holdings[symbol].totalBuyQty +=
        tx.quantity;

      holdings[symbol].totalBuyValue +=
        tx.quantity * tx.price;

    } else {

      holdings[symbol].quantity -=
        tx.quantity;

    }

  });

  return holdings;
};

const getPortfolioAnalytics =
async (req, res) => {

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

    const holdings =
      buildHoldings(
        transactions
      );

    let totalInvested = 0;

    let totalMarketValue = 0;

    const stockData = [];

    for (
      const holding
      of Object.values(
        holdings
      )
    ) {

      if (
        holding.quantity <= 0
      ) {
        continue;
      }

      const quote =
        await getStockQuote(
          holding.symbol
        );

      const avgCost =
        holding.totalBuyValue /
        holding.totalBuyQty;

      const invested =
        avgCost *
        holding.quantity;

      const marketValue =
        quote.c *
        holding.quantity;

      const profitLoss =
        marketValue -
        invested;

      totalInvested +=
        invested;

      totalMarketValue +=
        marketValue;

      stockData.push({

        symbol:
          holding.symbol,

        quantity:
          holding.quantity,

        avgCost:
          Number(
            avgCost.toFixed(2)
          ),

        currentPrice:
          quote.c,

        invested:
          Number(
            invested.toFixed(2)
          ),

        marketValue:
          Number(
            marketValue.toFixed(2)
          ),

        profitLoss:
          Number(
            profitLoss.toFixed(2)
          )

      });

    }

    const totalProfitLoss =
      totalMarketValue -
      totalInvested;

    const returnPercent =
      totalInvested
        ? (
            totalProfitLoss /
            totalInvested
          ) * 100
        : 0;

    res.json({

      invested:
        Number(
          totalInvested.toFixed(2)
        ),

      currentValue:
        Number(
          totalMarketValue.toFixed(2)
        ),

      profitLoss:
        Number(
          totalProfitLoss.toFixed(2)
        ),

      returnPercent:
        Number(
          returnPercent.toFixed(2)
        ),

      holdings:
        stockData

    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};
module.exports = {getPortfolioAnalytics};