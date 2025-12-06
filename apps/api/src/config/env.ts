import * as dotenv from "dotenv";

dotenv.config({
  path: `.env`,
  quiet: true,
});

export const ENV = {
  NODE_ENV: process.env.NODE_ENV,
  PORT: process.env.PORT || 3001,
  DATABASE_URL: process.env.DATABASE_URL || "",
  JWT_SECRET: process.env.JWT_SECRET || "supersecretkey",
};
