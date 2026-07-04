import api from "../api/axios";

export const getPortfolioAnalytics = async (
  portfolioId,
  token
) => {
  const response = await api.get(
    `/analytics/${portfolioId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};

export const getHoldings = async (
  portfolioId,
  token
) => {
  const response = await api.get(
    `/holdings/${portfolioId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};