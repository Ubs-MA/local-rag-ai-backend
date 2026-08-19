import express from "express";
import cors from "cors";

import healthRouter from "./routes/health.routes.js";
import conversationsRouter from "./routes/conversations.js";
import chatRouter from "./routes/chat.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173"
  })
);

app.use(express.json());

app.use("/api/health", healthRouter);
app.use("/api/conversations", conversationsRouter);
app.use("/api/chat", chatRouter);

export default app;