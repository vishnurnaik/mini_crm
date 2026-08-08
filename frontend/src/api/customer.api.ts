import api from "./api";
import { Customer } from "../types";

export async function getCustomers(
  search = "",
  page = 1
) {
  const response = await api.get("/customers", {
    params: {
      search,
      page,
      limit: 10
    }
  });

  return response.data;
}

export async function getCustomer(id: number) {
  const response = await api.get(`/customers/${id}`);

  return response.data;
}

export async function createCustomer(
  data: Partial<Customer>
) {
  const response = await api.post(
    "/customers",
    data
  );

  return response.data;
}

export async function updateCustomer(
  id: number,
  data: Partial<Customer>
) {
  const response = await api.put(
    `/customers/${id}`,
    data
  );

  return response.data;
}

export async function addFollowUp(
  customerId: number,
  data: {
    note: string;
    followUpAt: string;
  }
) {
  const response = await api.post(
    `/customers/${customerId}/follow-ups`,
    data
  );

  return response.data;
}