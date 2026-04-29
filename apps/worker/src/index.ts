// Worker entrypoint — consumes BullMQ tasks and runs them via the scheduler.
//
// v0.1 skeleton. Real execution lands when scheduler.ts + executors/{cli,sdk}.ts ship.

import { Worker } from "bullmq";
import { prisma } from "@agent-platform/db";
import { connection, QUEUE_NAME, type TaskJobPayload } from "./queue.js";

const workerId = `worker-${process.pid}-${Math.random().toString(36).slice(2, 8)}`;

console.log(`[worker] starting ${workerId} on queue '${QUEUE_NAME}'`);

const worker = new Worker<TaskJobPayload>(
  QUEUE_NAME,
  async (job) => {
    const { taskId, jobId, nodeId, attempt } = job.data;
    console.log(
      `[worker] picking up task=${taskId} job=${jobId} node=${nodeId} attempt=${attempt}`,
    );
    // Stub: mark the task as failed so the queue drains in dev. The real
    // scheduler/executor pipeline replaces this body in the next iteration.
    await prisma.task.update({
      where: { id: taskId },
      data: {
        status: "FAILED",
        errorCode: "not_implemented",
        errorMessage: "Worker scheduler/executor not yet implemented in v0.1",
        errorRetryable: false,
        finishedAt: new Date(),
      },
    });
  },
  {
    connection,
    concurrency: 4,
  },
);

worker.on("ready", () => console.log(`[worker] ready ${workerId}`));
worker.on("error", (err) => console.error(`[worker] error`, err));

const shutdown = async (signal: string) => {
  console.log(`[worker] received ${signal}, shutting down`);
  await worker.close();
  await connection.quit();
  process.exit(0);
};

process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));
