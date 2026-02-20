import { NextResponse } from "next/server";
import { TaskService } from "../../services/task-service"; // Adjust path if needed
import { verifySession } from "../../lib/auth";

export async function POST(req: Request) {
  try {
    const user = await verifySession(); // Protect the route
    const body = await req.json();
    
    const task = await TaskService.createTask({
      title: body.title,
      projectId: body.projectId,
      status: body.status
    });

    return NextResponse.json(task, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}