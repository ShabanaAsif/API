import { NextResponse } from "next/server";
import { TaskService } from "@/app/services/task-service"; 
import { verifySession } from "@/app/lib/auth";

export async function POST(req: Request) {
  try {
    const user = await verifySession(); // GUIDELINE: Auth check
    const body = await req.json();
    
    // Pass the simulated session user ID as the creatorId
    const task = await TaskService.createTask({
      title: body.title,
      projectId: body.projectId,
      creatorId: user.id, // From auth.ts: "user_admin_01"
      status: body.status
    });

    return NextResponse.json(task, { status: 201 });
  } catch (error: any) {
    // GUIDELINE: Consistent error formatting
    return NextResponse.json(
      { error: { code: "BAD_REQUEST", message: error.message } }, 
      { status: 400 }
    );
  }
}