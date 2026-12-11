import { createClient } from "redis";
import dotenv from "dotenv";

dotenv.config();

// Create Redis client
const redisClient = createClient({
  socket: {
    host: process.env.REDIS_HOST,
    port: Number(process.env.REDIS_PORT),
  },
});

// Handle Redis errors
redisClient.on("error", (err) => {
  console.log("Redis Client Error:", err);
});

// Connect to Redis
const connectRedis = async () => {
  try {
    await redisClient.connect();
    console.log("Redis connected successfully");
  } catch (error) {
    console.log("Redis connection failed:", error);
  }
};

export { redisClient, connectRedis };
