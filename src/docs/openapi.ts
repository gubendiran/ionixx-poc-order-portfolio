export const openApiDocument = {
  openapi: "3.1.0",
  info: {
    title: "Order Portfolio",
    version: "1.0.0",
    description: "POC for order portfolio"
  },
  servers: [{ url: "/" }],
  tags: [{ name: "Health" }, { name: "Orders" }],
  paths: {
    "/health": {
      get: {
        tags: ["Health"],
        summary: "Service health check",
        responses: {
          "200": {
            description: "Healthy",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", examples: ["ok"] }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/orders": {
      post: {
        tags: ["Orders"],
        summary: "online share split order portfolio",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateOrderRequest" }
            }
          }
        },
        responses: {
          "201": { description: "Created" },
          "400": { description: "Validation failure" }
        }
      },
      get: {
        tags: ["Orders"],
        summary: "Historic in-memory orders",
        parameters: [
          { in: "query", name: "orderType", schema: { type: "string", enum: ["BUY", "SELL"] } },
          { in: "query", name: "page", schema: { type: "integer", minimum: 0, default: 0 } },
          { in: "query", name: "pageSize", schema: { type: "integer", minimum: 1, maximum: 100, default: 10 } }
        ],
        responses: { "200": { description: "Created order history" } }
      }
    },
    "/api/v1/orders/{id}": {
      get: {
        tags: ["Orders"],
        summary: "Get order by ID",
        parameters: [{
          in: "path",
          name: "id",
          required: true,
          schema: { type: "string", format: "uuid" }
        }],
        responses: {
          "200": { description: "Order found" },
          "400": { $ref: "#/components/responses/ValidationError" },
          "404": { description: "Order not found" }
        }
      }
    },
  },

  components: {
    schemas: {
      CreateOrderRequest: {
        type: "object",
        additionalProperties: false,
        required: ["orderType", "investmentAmount", "shares"],
        properties: {
          orderType: { type: "string", enum: ["BUY", "SELL"] },
          investmentAmount: { type: "number", exclusiveMinimum: 0, examples: [200] },
          shares: {
            type: "array",
            minItems: 1,
            description: "Weights must total 100. marketPrice overrides the configured default.",
            items: {
              type: "object",
              additionalProperties: false,
              required: ["symbol", "percentage"],
              properties: {
                symbol: { type: "string", examples: ["AAPL"] },
                percentage: { type: "number", exclusiveMinimum: 0, maximum: 100, examples: [100] },
                marketPrice: { type: "number", exclusiveMinimum: 0, examples: [100] }
              }
            },
            example: [
              {
      "symbol": "AAPL",
      "percentage": 60,
      "marketPrice": 150
    },
    {
      "symbol": "TSPL",
      "percentage": 40,
    }
            ]
          }
        }
      }
    },
    responses: {
      ValidationError: {
        description: "Request validation failed"
      }
    }
  }
};
