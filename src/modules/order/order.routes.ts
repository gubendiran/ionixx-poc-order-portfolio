import { Router } from "express";
import { createOrder, getOrder, orderHistory } from "./order.controller";
import {
  createOrderSchema,
  OrderHistorySchema,
  orderIdSchema
} from "./order.validation";
import { validate } from "../../middleware/validate";

export const orderRouter = Router();

orderRouter.get("/", validate(OrderHistorySchema), orderHistory);
orderRouter.get("/:id", validate(orderIdSchema), getOrder);
orderRouter.post("/", validate(createOrderSchema), createOrder);
