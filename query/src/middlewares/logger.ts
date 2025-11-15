import { NextFunction, RequestHandler } from "express";

const logger: RequestHandler = (req, res, next) => {
  console.table([
    {
      method: req.method,
      url: req.url,
      body: req.body,
    },
  ]);
  next();
};

export default logger;
