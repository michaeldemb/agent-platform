// BullMQ queue/worker wiring. Connection is shared via Redis URL.

import IORedis from "ioredis";
import { Queue, QueueEvents } from "bullmq";

export const QUEUE_NAME = "tasks";

const redisUrl = process.env.REDIS_URL ?? "redis://localhost:6379";

// `maxRetriesPerRequest: null` is required by BullMQ for blocking commands.
export const connection = new IORedis(redisUrl, {
  maxRetriesPerRequest: null,
});

export const taskQueue = new Queue(QUEUE_NAME, { connection });
export const taskQueueEvents = new QueueEvents(QUEUE_NAME, { connection });

export interface TaskJobPayload {
  taskId: string;
  jobId: string;
  nodeId: string;
  attempt: number;
}
