import express, { type Request, type Response, type Express } from "express";
import { APP_NAME } from "@repo/shared/constants";

export const app: Express = express();

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({ message: `Welcome to ${APP_NAME} API` });
});

app.get("/health", (req: Request, res: Response) => {
  res.json({ status: "ok" });
});
