// app/scripts/benchmark-index.ts
import { db } from "../lib/db";
import { benchmark } from "../lib/benchmark";

async function run() {
  const query = `SELECT * FROM "Task" WHERE "status" = 'COMPLETED'`;
  console.log("--- Starting Database Benchmark ---");

  await benchmark("Raw SQL Execution", async () => {
    return await db.$queryRawUnsafe(query);
  });

  const plan = await db.$queryRawUnsafe(`EXPLAIN ANALYZE ${query}`);
  console.log("Database Execution Plan:");
  console.table(plan);
}

run().catch(console.error).finally(() => db.$disconnect());
