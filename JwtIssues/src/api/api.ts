import axios from "axios";

export const API_URL: string = "http://localhost:7028/api/";

// наш инстанс аксиоса которые куки впихивает в запрос
export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});
