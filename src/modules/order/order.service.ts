import { randomUUID } from "node:crypto";
import { env } from "./../../config/env";
import { AppError } from "../../common/app-error";
import type { CreateOrderInput, ListParams, OrderDetails, PaginatedList } from "./order.types";
import { round, nextExecutionDate } from "./order.utils"
import { ERROR_MESSAGES } from "../../constants";

const ordersHistory = new Map<string, OrderDetails>();

export const orderService = {
  orderHistory(params: ListParams): PaginatedList<OrderDetails> {
    const { page, pageSize, orderType } = params
    let orders = [...ordersHistory.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    if(params?.orderType) {
      orders = orders.filter(o => o.orderType === orderType);
    }
    if(page && pageSize && orders.length < ((page+1) * pageSize)) {
      orders = []
    }
    orders = orders.slice(page, pageSize)
    const orderList: PaginatedList<OrderDetails>  = {
      data: orders,
      page,
      pageSize,
      count: orders.length,
    }  
    return orderList;
  },

  getById(id: string): OrderDetails {
    const order = ordersHistory.get(id); 
    if (!order) throw new AppError(404, ERROR_MESSAGES.ORDER.ORDER_NOT_FOUND);
    return order; 
  },

  create(input: CreateOrderInput): OrderDetails {
    let allocated = 0;
    const lines = input.shares.map((p, i) => {
      const investmentAmount = i === input.shares.length - 1 ? round(input.investmentAmount - allocated, 2) : round(input.investmentAmount * p.percentage / 100, 2);
      allocated = round(allocated + investmentAmount, 2);
      const sharePrice = p.marketPrice ?? env.defaultSharePrice;
      return { 
        sharePrice,
        investmentAmount,
        symbol: p.symbol, 
        weightPercentage: p.percentage, 
        priceSource: (p.marketPrice === undefined ? "DEFAULT" : "PARTNER") as "DEFAULT" | "PARTNER",
        quantity: round(investmentAmount / sharePrice, env.shareQtyDecimalPrecision) };
    });
    const order: OrderDetails = {
      id: randomUUID(),
      orderType: input.orderType,
      totalAmount: input.investmentAmount,
      executionDate: nextExecutionDate(),
      status: "SCHEDULED",
      createdAt: new Date().toISOString(),
      shareDetails: lines
    };
    ordersHistory.set(order.id, order); return order;
    return order;
  },

  reset(): void {
    ordersHistory.clear();
  }
};
