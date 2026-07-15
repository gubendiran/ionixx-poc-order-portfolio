process.env.NODE_ENV = "test";
process.env.LOG_LEVEL = "silent";

import request from "supertest";
import { createApp } from "../src/app";

describe("API documentation", () => {
  it("serves the OpenAPI document", async () => {
    const response = await request(createApp()).get("/api-docs.json");

    expect(response.status).toBe(200);
    expect(response.body.openapi).toBe("3.1.0");
    expect(response.body.paths["/api/v1/orders"]).toBeDefined();
  });
});
