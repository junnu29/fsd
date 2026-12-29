require("dotenv").config();
const app = require("./app");
const { connectDB } = require("./config/db");

const PORT = Number(process.env.PORT) || 3010;

async function start() {
  await connectDB(process.env.MONGO_URI);
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

if (require.main === module) {
  start().catch((error) => {
    console.error("Failed to start server:", error);
    process.exit(1);
  });
}
