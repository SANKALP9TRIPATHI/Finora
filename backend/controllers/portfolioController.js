const Portfolio = require("../models/Portfolio");
const createPortfolio = async (
  req,
  res
) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "Portfolio name required"
      });
    }

    const portfolio =
      await Portfolio.create({
        userId: req.user._id,
        name,
        description
      });

    res.status(201).json(portfolio);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getPortfolios = async (
  req,
  res
) => {
  try {
    const portfolios =
      await Portfolio.find({
        userId: req.user._id
      }).sort({
        createdAt: -1
      });

    res.json(portfolios);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getPortfolioById = async (
  req,
  res
) => {
  try {
    const portfolio =
      await Portfolio.findOne({
        _id: req.params.id,
        userId: req.user._id
      });

    if (!portfolio) {
      return res.status(404).json({
        message: "Portfolio not found"
      });
    }

    res.json(portfolio);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const updatePortfolio = async (
  req,
  res
) => {
  try {
    const portfolio =
      await Portfolio.findOne({
        _id: req.params.id,
        userId: req.user._id
      });

    if (!portfolio) {
      return res.status(404).json({
        message: "Portfolio not found"
      });
    }

    portfolio.name =
      req.body.name || portfolio.name;

    portfolio.description =
      req.body.description ??
      portfolio.description;

    await portfolio.save();

    res.json(portfolio);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const deletePortfolio = async (
  req,
  res
) => {
  try {
    const portfolio =
      await Portfolio.findOne({
        _id: req.params.id,
        userId: req.user._id
      });

    if (!portfolio) {
      return res.status(404).json({
        message: "Portfolio not found"
      });
    }

    await portfolio.deleteOne();

    res.json({
      message:
        "Portfolio deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
module.exports = {
  createPortfolio,
  getPortfolios,
  getPortfolioById,
  updatePortfolio,
  deletePortfolio
};