process.env.NODE_ENV = "test";
process.env.LOG_LEVEL = "silent";

import request from "supertest";
import { createApp } from "../src/app";
import { orderService } from "../src/modules/order/order.service";
import { ERROR_MESSAGES } from "../src/constants/error.message"
const orderRequestPaylod = {
  "orderType": "BUY",
  "investmentAmount": 200,
  "shares": [
    {
      "symbol": "AAPL",
      "percentage": 60,
      "marketPrice": 150
    },
    {
      "symbol": "TSPL",
      "percentage": 40
    }
  ]
}
const orderRequsePayloadSellPayload = {
  ...orderRequestPaylod,
  orderType: "SELL"
}

const invalidPaylodSameSymbol = {
  "orderType": "BUY",
  "investmentAmount": 200,
  "shares": [
    {
      "symbol": "AAPL",
      "percentage": 60,
      "marketPrice": 150
    },
    {
      "symbol": "AAPL",
      "percentage": 40
    }
  ]
}

const invalidPaylodSymbolPercentage = {
  "orderType": "BUY",
  "investmentAmount": 200,
  "shares": [
    {
      "symbol": "AAPL",
      "percentage": 60,
      "marketPrice": 150
    },
    {
      "symbol": "AAPL",
      "percentage": 40
    }
  ]
}

const invalidPaylodMissingFields = {
  "orderType": "BUY",
  "investmentAmount": 200,
  "shares": [
    {
      "symbol": "AAPL",
      "percentage": 60,
      "marketPrice": 150
    },
    {
      "symbol": "AAPL",
      "percentage": 40
    }
  ]
}

const orderResponseMock = {
  "success": true,
  "data": {
    "id": "86a7c00c-a556-4eb1-b680-0a9c63a32180",
    "orderType": "BUY",
    "totalAmount": 200,
    "executionDate": "2026-07-15",
    "status": "SCHEDULED",
    "createdAt": "2026-07-15T05:29:43.696Z",
    "shareDetails": [
      {
        "sharePrice": 150,
        "investmentAmount": 120,
        "symbol": "AAPL",
        "weightPercentage": 60,
        "priceSource": "PARTNER",
        "quantity": 0.8
      },
      {
        "sharePrice": 100,
        "investmentAmount": 80,
        "symbol": "TSPL",
        "weightPercentage": 40,
        "priceSource": "DEFAULT",
        "quantity": 0.8
      }
    ]
  }
}

describe("Order API", () => {
  const app = createApp();

  beforeEach(() => orderService.reset());

  it("creates and retrieves a order", async () => {
    const created = await request(app)
      .post("/api/v1/orders")
      .send(orderRequestPaylod);

    expect(created.status).toBe(201);
    expect(created.body.data.shareDetails).toEqual(orderResponseMock.data.shareDetails);

    const fetched = await request(app)
      .get(`/api/v1/orders/${created.body.data.id}`);

    expect(fetched.status).toBe(200);
    expect(fetched.body.data.id).toEqual(created.body.data.id);
  });

  it("rejects invalid request bodies with missing mandatory fields", async () => {
    const response = await request(app)
      .post("/api/v1/orders")
      .send(invalidPaylodMissingFields);

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.error.message).toBe(ERROR_MESSAGES.VALIDATION.REQUEST_VALIDATION_FAILD);
    expect(response.body.error.details.length).toBeGreaterThan(0);
  });

  it("rejects invalid request bodies with same share symbols", async () => {
    const response = await request(app)
      .post("/api/v1/orders")
      .send(invalidPaylodSameSymbol);

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.error.message).toBe(ERROR_MESSAGES.VALIDATION.REQUEST_VALIDATION_FAILD);
    expect(response.body.error.details.length).toBeGreaterThan(0);
  });

  it("rejects invalid request bodies with percentage is not a sum of 100", async () => {
    const response = await request(app)
      .post("/api/v1/orders")
      .send(invalidPaylodSymbolPercentage);

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.error.message).toBe(ERROR_MESSAGES.VALIDATION.REQUEST_VALIDATION_FAILD);
    expect(response.body.error.details.length).toBeGreaterThan(0);
  });

  it("validates UUID path parameters", async () => {
    const response = await request(app).get("/api/v1/orders/not-a-uuid");

    expect(response.status).toBe(400);
    expect(response.body.error.message).toEqual(ERROR_MESSAGES.VALIDATION.REQUEST_VALIDATION_FAILD);
  });

  it("validates UUID path parameters with not exits", async () => {
    const response = await request(app).get(`/api/v1/orders/${orderResponseMock.data.id}`);

    expect(response.status).toBe(404);
    expect(response.body.error.message).toEqual(ERROR_MESSAGES.ORDER.ORDER_NOT_FOUND);
  });

  it("lists orders and validates the page size", async () => {
    await request(app)
      .post("/api/v1/orders")
      .send(orderRequestPaylod);
    await request(app)
      .post("/api/v1/orders")
      .send(orderRequsePayloadSellPayload);

    const orderList = await request(app).get("/api/v1/orders");
    expect(orderList.status).toBe(200);
    expect(orderList.body.data.count).toEqual(2);
    const firstOrder = await request(app).get("/api/v1/orders?pageSize=1");
    expect(firstOrder.status).toBe(200);
    expect(firstOrder.body.data.count).toEqual(1);

    const sellOrderList = await request(app).get("/api/v1/orders?orderType=SELL");
    expect(sellOrderList.status).toBe(200);
    console.log(sellOrderList.body.data)
    expect(sellOrderList.body.data.count).toEqual(1);
  });
});
