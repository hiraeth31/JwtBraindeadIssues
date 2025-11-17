import axios, { type AxiosResponse } from "axios";
import type { Envelope } from "../models/Envelope";
import type { LoginResponse } from "../models/LoginResponse";
import { api } from "./api";

const API_URL: string = "http://localhost:7028/api/";

export class AccountService {
  static async login(
    email: string,
    password: string
  ): Promise<AxiosResponse<Envelope<LoginResponse>>> {
    return api.post<Envelope<LoginResponse>>("accounts/login", {
      email,
      password,
    });
  }

  // не тестил
  static async logout() {
    return api.post<Envelope<LoginResponse>>("accounts/logout");
  }

  static refresh() {
    return axios.post<Envelope<LoginResponse>>(
      API_URL + "accounts/refresh",
      {},
      {
        withCredentials: true,
      }
    );
  }
}
