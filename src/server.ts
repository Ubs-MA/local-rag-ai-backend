import app from "./app.js";
import { env } from "./config/env.js";
import { connectDB } from "./config/db.js";

const start = async () => {
  try {
    // Connect to MongoDB
    await connectDB();
    
    // Start server
    app.listen(env.port, () => {
      console.log(
        `✓ AI Chat Server running on http://localhost:${env.port}`
      );
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

start();