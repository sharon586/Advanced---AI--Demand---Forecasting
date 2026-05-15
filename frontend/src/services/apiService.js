import API from "../api/axios";

export const registerUser = (data) =>
  API.post("/auth/register", data);

export const loginUser = (data) =>
  API.post("/auth/login", data);

export const uploadDataset = (formData) =>
  API.post("/datasets/upload", formData);

export const linearForecast = () =>
  API.get("/forecast/linear");

export const randomForestForecast = () =>
  API.get("/forecast/random-forest");

export const xgboostForecast = () =>
  API.get("/forecast/xgboost");

export const getReports = () =>
  API.get("/reports/monthly");