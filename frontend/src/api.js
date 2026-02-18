import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000"
});

// ===== SCREENER =====
export const runScreener = (filters) => {
  return API.post("/screener", filters);
};

// ===== COMPARE =====
export const compareStocks = (data) => {
  return API.post("/compare", data);
};

// ===== CHART =====
export const getChart = (symbol) => {
  return API.get(`/chart/${symbol}`);
};
export const addPortfolio = (data) =>
  API.post("/add-portfolio", data);

export const getPortfolio = () =>
  API.get("/portfolio");
