import axios from "axios";

const API_BASE_URL = "https://crudcrud.com/api/2221957101024d6eb1e8d49e2fd05745";

export const api = axios.create({
    baseURL: API_BASE_URL,
});