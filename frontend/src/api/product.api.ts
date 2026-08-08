import api from "./api";
import { Product } from "../types";

export async function getProducts(
  search = "",
  page = 1
) {
  const response = await api.get("/products", {
    params: {
      search,
      page,
      limit: 10
    }
  });

  return response.data;
}

export async function createProduct(
  data: Partial<Product>
) {
  const response = await api.post(
    "/products",
    data
  );

  return response.data;
}

export async function updateProduct(
  id: number,
  data: Partial<Product>
) {
  const response = await api.put(
    `/products/${id}`,
    data
  );

  return response.data;
}