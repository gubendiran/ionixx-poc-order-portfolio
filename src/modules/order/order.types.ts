export interface Order {
  id: string;
  name: string;
  email: string;
  age?: number;
  createdAt: string;
}

export interface CreateOrderInput {
  name: string;
  email: string;
  age?: number;
}

export type OrderType = "BUY" | "SELL";

export interface CreateOrderInput { 
  orderType: OrderType;
  investmentAmount: number;
  shares: { 
    symbol: string;
    percentage: number;
    marketPrice?: number }[] 
  }

export interface OrderDetails { 
  id: string; 
  orderType: OrderType;
  totalAmount: number;
  executionDate: string;
  status: "SCHEDULED";
  createdAt: string; 
  shareDetails: { 
    symbol: string; 
    weightPercentage: number; 
    sharePrice: number; 
    priceSource: "PARTNER" | "DEFAULT";
    investmentAmount: number; 
    quantity: number 
  }[] }

  export interface ListParams {
  orderType?: OrderType;
  pageSize?: number;
  page?: number;
}

export interface PaginatedList<T> {
  data: T[];
  page?: number;
  pageSize?: number;
  totalPages?: number;
  count?: number;
}


