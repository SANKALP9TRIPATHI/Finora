import api from "../api/axios";

export const getPortfolios = async (token) => {
  const response = await api.get(
    "/portfolios",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const createPortfolio = async (
  portfolioData,
  token
) => {
  const response = await api.post(
    "/portfolios",
    portfolioData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const deletePortfolio = async (
  portfolioId,
  token
) => {
  const response = await api.delete(
    `/portfolios/${portfolioId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};