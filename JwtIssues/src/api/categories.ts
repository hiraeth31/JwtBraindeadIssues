import axios from "axios";

const API_URL: string = "http://localhost:7028/api/";

export async function getCategories() {
  const response = await axios.get<string[]>(API_URL + "categories");
  return response.data;
}
