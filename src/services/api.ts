import axios from "axios";

const API_BASE_URL = "https://crudcrud.com/api/c6a0bf2d76ae48bb855130aa419115b3";

export const api = axios.create({
    baseURL: API_BASE_URL,
});