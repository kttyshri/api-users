import express from "express";
import cors from "cors";
import "dotenv/config";
import mongoose from "mongoose";
import { dbConfig } from "./config/db-config.js";
import router from "./router/index.js";
import { serverConfig } from "./config/server-config.js";

const app = express();

async function main() {
  app.use(cors());
  app.use(express.json());

  try {
    await mongoose.connect(dbConfig.url);
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error("Error connecting to MongoDB:", err.message);
    process.exit(1);
  }

  app.use("/api", router);

  const port = serverConfig.port

  app.listen(port, (err) => {
    if (err) {
      console.error("Error starting server:", err.message);
      process.exit(1);
    }
    console.log(`Server running on port ${port}`);
  });
}

main();
