const Transaction = require(
  "../models/Transaction"
);

const Portfolio = require(
  "../models/Portfolio"
);
// const verifyPortfolioOwnership =
// async (portfolioId, userId) => {

//   const portfolio =
//     await Portfolio.findOne({
//       _id: portfolioId,
//       userId
//     });

//   return portfolio;
// };
const {
  verifyPortfolioOwnership
} = require(
  "../utils/portfolioUtils"
);
const getCurrentHolding =
async (portfolioId, symbol) => {

  const transactions =
    await Transaction.find({
      portfolioId,
      symbol
    });

  let holding = 0;

  transactions.forEach(tx => {
    if (tx.type === "BUY") {
      holding += tx.quantity;
    } else {
      holding -= tx.quantity;
    }
  });

  return holding;
};
const addTransaction =
async (req, res) => {
  try {

    const {
      portfolioId,
      symbol,
      type,
      quantity,
      price,
      date
    } = req.body;

    const portfolio =
      await verifyPortfolioOwnership(
        portfolioId,
        req.user._id
      );

    if (!portfolio) {
      return res.status(404).json({
        message:
          "Portfolio not found"
      });
    }

    if (type === "SELL") {

      const holding =
        await getCurrentHolding(
          portfolioId,
          symbol
        );

      if (quantity > holding) {
        return res.status(400).json({
          message:
            `Cannot sell ${quantity}. Only ${holding} shares available.`
        });
      }
    }

    const transaction =
      await Transaction.create({
        portfolioId,
        symbol,
        type,
        quantity,
        price,
        date
      });

    res.status(201).json(
      transaction
    );

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
const getTransactions =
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
      })
      .sort({
        date: -1
      });

    res.json(transactions);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
const deleteTransaction =
async (req, res) => {

  try {

    const transaction =
      await Transaction.findById(
        req.params.id
      );

    if (!transaction) {
      return res.status(404).json({
        message:
          "Transaction not found"
      });
    }

    const portfolio =
      await verifyPortfolioOwnership(
        transaction.portfolioId,
        req.user._id
      );

    if (!portfolio) {
      return res.status(403).json({
        message:
          "Unauthorized"
      });
    }

    await transaction.deleteOne();

    res.json({
      message:
        "Transaction deleted"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
module.exports = {
  addTransaction,
  getTransactions,
  deleteTransaction
};