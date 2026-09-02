import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

export const getProducts = () => API.get("/products");

export const getProduct = (id) => API.get(`/products/${id}`);

export const addProduct = (product) => API.post("/products", product);

export const updateProduct = (id, product) =>
  API.put(`/products/${id}`, product);

export const deleteProduct = (id) => API.delete(`/products/${id}`);

export const getOrders = () => API.get("/orders");

export const addOrder = (order) => API.post("/orders", order);

export default API;
