const Portfolio = require(
  "../models/Portfolio"
);

const verifyPortfolioOwnership =
async (portfolioId, userId) => {

  return await Portfolio.findOne({
    _id: portfolioId,
    userId
  });

};

module.exports = {
  verifyPortfolioOwnership
};