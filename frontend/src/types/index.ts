export interface User {
  id: number;
  name: string;
  email: string;
  role: "ADMIN" | "SALES" | "WAREHOUSE" | "ACCOUNTS";
}

export interface Customer {
  id: number;
  name: string;
  mobile: string;
  email?: string;
  businessName: string;
  gstNumber?: string;
  type: "RETAIL" | "WHOLESALE" | "DISTRIBUTOR";
  address: string;
  status: "LEAD" | "ACTIVE" | "INACTIVE";
  followUpDate?: string;
  notes?: string;
  createdAt: string;
}

export interface Product {
  id: number;
  name: string;
  sku: string;
  category: string;
  unitPrice: number;
  currentStock: number;
  minStock: number;
  warehouse: string;
}

export interface StockMovement {
  id: number;
  quantity: number;
  type: "IN" | "OUT";
  reason: string;
  createdAt: string;
  product: Product;
  createdBy: {
    name: string;
  };
}

export interface ChallanItem {
  id?: number;
  productId: number;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Challan {
  id: number;
  challanNumber: string;
  totalQuantity: number;
  status: "DRAFT" | "CONFIRMED" | "CANCELLED";
  createdAt: string;
  customer: Customer;
  createdBy: {
    name: string;
  };
  items: ChallanItem[];
}