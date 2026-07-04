const axios = require("axios");
const getStockQuote = async(
    symbol
) => {
    const response = 
    await axios.get(
        `https://finnhub.io/api/v1/quote`,
      {
        params: {
          symbol,
          token:
            process.env.FINNHUB_API_KEY
        }
      }
    );
    return response.data;
};
module.exports = {
    getStockQuote
};