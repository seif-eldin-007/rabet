import { config } from "@repo/eslint-config/base";

export default [
  {
    ignores: ["node_modules/**"],
  },
  ...config,
];
