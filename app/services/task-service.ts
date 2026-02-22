import { db } from "../lib/db";

export class TaskService {
  static async createTask(data: { title: string; projectId: string; creatorId: string; status?: string }) {
    // Guidelines: Wrap multi-step operations in a transaction [Step 09]
    return await db.$transaction(async (tx:any) => {
      // 1. Verify project existence
      const project = await tx.project.findUnique({
        where: { id: data.projectId }
      });

      if (!project) throw new Error("Project not found");

      // 2. Create the task with correct relations [Step 06]
      return await tx.task.create({
        data: {
          title: data.title,
          status: data.status || "OPEN",
          projectId: data.projectId,
          creatorId: data.creatorId,
        },
        include: {
          project: true, // Join project data
          creator: true  // Join creator data
        }
      });
    });
  }
}