import api from "./api";

export interface ChallanItemRequest {
  productId: number;
  quantity: number;
}

export interface CreateChallanRequest {
  customerId: number;
  status: "DRAFT" | "CONFIRMED";
  items: ChallanItemRequest[];
}

export async function getChallans(
  search = "",
  status = "",
  page = 1
) {
  const response = await api.get(
    "/challans",
    {
      params: {
        search,
        status,
        page,
        limit: 10
      }
    }
  );

  return response.data;
}

export async function getChallan(
  id: number
) {
  const response = await api.get(
    `/challans/${id}`
  );

  return response.data;
}

export async function createChallan(
  data: CreateChallanRequest
) {
  const response = await api.post(
    "/challans",
    data
  );

  return response.data;
}

export async function updateChallan(
  id: number,
  data: {
    status: "DRAFT" | "CONFIRMED" | "CANCELLED";
  }
) {
  const response = await api.patch(
    `/challans/${id}`,
    data
  );

  return response.data;
}

export async function cancelChallan(
  id: number
) {
  const response = await api.patch(
    `/challans/${id}/cancel`
  );

  return response.data;
}