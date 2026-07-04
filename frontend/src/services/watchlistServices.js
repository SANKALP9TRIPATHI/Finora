import api from "../api/axios";

export const getWatchlist = async (
  token
) => {

  const response =
    await api.get(
      "/watchlist",
      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

  return response.data;
};

export const addToWatchlist =
async (
  symbol,
  token
) => {

  const response =
    await api.post(
      "/watchlist",
      { symbol },
      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

  return response.data;
};

export const removeFromWatchlist =
async (
  id,
  token
) => {

  const response =
    await api.delete(
      `/watchlist/${id}`,
      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

  return response.data;
};