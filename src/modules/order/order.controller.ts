import type { RequestHandler } from "express";
import { StatusCodes } from "http-status-codes";
import type { CreateOrderInput, ListParams, OrderType } from "./order.types";
import { orderService } from "./order.service";
import { env } from "../../config/env";

export const orderHistory: RequestHandler = (req, res) => {
  const pageSize = Number(req.query.pageSize ?? env.orderListSize);
  const page = Number(req.query.page ?? 0);
  const orderType = req.query.orderType ?? null;
  const params: ListParams = {
    page,
    pageSize,
  }
  if(req.query.orderType) {
    params.orderType = orderType as OrderType;
  }
  res.status(StatusCodes.OK).json({
    success: true,
    data: orderService.orderHistory(params)
  });
};

export const getOrder: RequestHandler<{ id: string }> = (req, res) => {
  res.status(StatusCodes.OK).json({
    success: true,
    data: orderService.getById(req.params.id)
  });
};

export const createOrder: RequestHandler<
  Record<string, never>,
  unknown,
  CreateOrderInput
> = (req, res) => {
  res.status(StatusCodes.CREATED).json({
    success: true,
    data: orderService.create(req.body)
  });
};
