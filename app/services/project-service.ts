// app/services/project-service.ts
import { db } from "../lib/db";
import { benchmark } from "../lib/benchmark";

export const ProjectService = {
  getAllProjects: async () => {
    return await benchmark("Fetch All Projects", async () => {
      return await db.project.findMany({
        include: { tasks: true },
        orderBy: { createdAt: "desc" },
      });
    });
  },

  /**
   * Step 9: Transaction with Rollback Support
   */
  createProject: async (data: { title: string; userId: string }, shouldFail = false) => {
    return await db.$transaction(async (tx:any) => {
      const project = await tx.project.create({
        data: {
          title: data.title,
          userId: data.userId,
        },
      });

      if (shouldFail) {
        throw new Error("Simulated Rollback: Step 9 Test");
      }

      return project;
    });
  },
};