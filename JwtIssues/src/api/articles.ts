import type { AxiosResponse } from "axios";
import type { Envelope } from "../models/Envelope";
import { api } from "./api";
import type { Article } from "@/models/Article";

const API_URL: string = "http://localhost:7028/api/";

export class ArticleService {
  static async getArticles(): Promise<AxiosResponse<Envelope<Article[]>>> {
    return api.get<Envelope<Article[]>>("articles");
  }
}
