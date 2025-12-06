import express, { type Request, type Response, type Express } from "express";

export const app: Express = express();

app.use(express.json());

app.get("/health", (req: Request, res: Response) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: `${(process.uptime() / 60).toFixed(2)} minutes`,
  });
});
