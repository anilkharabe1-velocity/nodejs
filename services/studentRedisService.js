// cacheStudent => create
// getCacheStudent => get
// removeCacheStudent => delete

import { redisClient } from "../config/redis.js";

const TTL = 60 * 5;

const cacheStudent = async (studentId, studentData) => {
  try {
    await redisClient.set(studentId, JSON.stringify(studentData), { EX: TTL });
  } catch (error) {
    console.log("redis get failed", error.message);
    return null;
  }
};

const getCacheStudent = async (studentId) => {
  try {
    const data = await redisClient.get(studentId);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.log("redis get failed", error.message);
    return null;
  }
};

const removeCacheStudent = async (studentId) => {
  try {
    await redisClient.del(studentId);
  } catch (error) {
    console.log("redis get failed", error.message);
    return null;
  }
};

export { cacheStudent, getCacheStudent, removeCacheStudent };
