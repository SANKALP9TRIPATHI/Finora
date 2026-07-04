import api from "../api/axios";

export const getTransactions = async (
  portfolioId,
  token
) => {

  const response =
    await api.get(
      `/transactions/${portfolioId}`,
      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

  return response.data;
};

export const addTransaction = async (
  transactionData,
  token
) => {

  const response =
    await api.post(
      "/transactions",
      transactionData,
      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

  return response.data;
};

export const deleteTransaction = async (
  transactionId,
  token
) => {

  const response =
    await api.delete(
      `/transactions/${transactionId}`,
      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

  return response.data;
};