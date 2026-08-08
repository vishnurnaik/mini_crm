import api from "./api";
import { StockMovement } from "../types";

export async function getStockMovements(
  productId?: number,
  page = 1
) {
  const response = await api.get(
    "/stock-movements",
    {
      params: {
        productId,
        page,
        limit: 20
      }
    }
  );

  return response.data;
}

export async function createStockMovement(data: {
  productId: number;
  quantity: number;
  type: "IN" | "OUT";
  reason: string;
}) {
  const response = await api.post(
    "/stock-movements",
    data
  );

  return response.data;
}