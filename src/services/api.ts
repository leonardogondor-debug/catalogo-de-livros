import axios from "axios";

const API_BASE_URL = "https://crudcrud.com/api/9f3dc701f4884fdb88b8cd1834f684e3";

export const api = axios.create({
    baseURL: API_BASE_URL,
});