const Watchlist =
require("../models/Watchlist");

const {
  getStockQuote
} = require(
  "../services/stockService"
);

const getWatchlist =
async (req, res) => {

  try {

    const watchlist =
      await Watchlist.find({
        userId:
          req.user._id,
      });

    const data =
      await Promise.all(
        watchlist.map(
          async item => {

            const quote =
              await getStockQuote(
                item.symbol
              );

            return {
              _id: item._id,
              symbol:
                item.symbol,

              currentPrice:
                quote.c,

              change:
                quote.d,

              percentChange:
                quote.dp,
            };
          }
        )
      );

    res.json(data);

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });

  }

};

const addToWatchlist =
async (req, res) => {

  try {

    const { symbol } =
      req.body;

    const exists =
      await Watchlist.findOne({
        userId:
          req.user._id,

        symbol:
          symbol.toUpperCase(),
      });

    if (exists) {

      return res
        .status(400)
        .json({
          message:
            "Already added",
        });

    }

    const item =
      await Watchlist.create({
        userId:
          req.user._id,

        symbol:
          symbol.toUpperCase(),
      });

    res.status(201)
      .json(item);

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });

  }

};

const removeFromWatchlist =
async (req, res) => {

  try {

    await Watchlist.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message:
        "Removed",
    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });

  }

};

module.exports = {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
};