import axios from "axios";
import { API_BASE_URL } from "./apiConfig";

const refresh_api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true,

    headers: {
        "Content-Type": "application/json",
    },
});

export default refresh_api;