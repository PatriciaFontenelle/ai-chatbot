import axios from "axios";

const url = "https://generativelanguage.googleapis.com/";

const api = axios.create({ baseURL: url });

export default api;
