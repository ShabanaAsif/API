// app/scripts/test-transaction.ts
import { ProjectService } from "../services/project-service";
import { db } from "../lib/db";

async function test() {
  console.log("--- Starting Transaction Rollback Test ---");

  const testTitle = "Ghost Project " + Date.now();

  try {
    // We pass 'true' to force a failure and test the rollback
    await ProjectService.createProject({ title: testTitle, userId: "user_1" }, true);
  } catch (error: any) {
    console.log(`\x1b[33mCaught expected error: ${error.message}\x1b[0m`);
  }

  const project = await db.project.findFirst({ where: { title: testTitle } });

  console.log("-----------------------------------------");
  if (!project) {
    console.log("SUCCESS: Transaction rolled back. No data was saved.");
  } else {
    console.error("FAILURE: Project was saved despite the error!");
  }
  console.log("-----------------------------------------");
}

test().catch(console.error).finally(() => db.$disconnect());

