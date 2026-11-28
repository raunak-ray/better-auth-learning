import app from "./app";
import { env } from "./config/env";

const PORT = env.PORT;

app.listen(PORT, () => {
  console.log(`API running on ${env.BASE_URL}`);
  console.log(`Health check: ${env.BASE_URL}/health`);
});
