import type { NextFunction, Request, Response } from "express";
import type Joi from "joi";
import { AppError } from "../common/app-error";

type RequestSchemas = Partial<Record<"body" | "params" | "query", Joi.Schema>>;

export const validate =
  (schemas: RequestSchemas) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    for (const key of ["params", "query", "body"] as const) {
      const schema = schemas[key];
      if (!schema) continue;

      const { value, error } = schema.validate(req[key], {
        abortEarly: false,
        stripUnknown: true,
        convert: true
      });

      if (error) {
        next(
          new AppError(
            400,
            "Request validation failed",
            error.details.map((detail) => ({
              message: detail.message,
              path: detail.path.join(".")
            }))
          )
        );
        return;
      }

      if (key === "body") req.body = value;
      if (key === "params") Object.assign(req.params, value);
      if (key === "query") Object.assign(req.query, value);
    }

    next();
  };
