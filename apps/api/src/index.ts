import { app } from "./app.js";
import { ENV } from "./config/env.js";

app.listen(() => {
  console.log(
    `[✅] API server is running on port http://localhost:${ENV.PORT} in ${ENV.NODE_ENV} mode`
  );
});
