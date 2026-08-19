import "dotenv/config";

const requiredEnv = (name: string): string => {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
};

export const env = {
  port: Number(process.env.PORT ?? 5000),
  nodeEnv: process.env.NODE_ENV ?? "development",
  geminiApiKey: requiredEnv("GEMINI_API_KEY"),
  mongoUri: requiredEnv("MONGODB_URI")
};

console.log("Configuration loaded:", {
  port: env.port,
  nodeEnv: env.nodeEnv,
  geminiApiKey: Boolean(env.geminiApiKey),
  mongoUri: Boolean(env.mongoUri)
});