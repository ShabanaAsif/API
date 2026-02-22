

import { NextResponse } from 'next/server';
import { db } from "@/app/lib/db"; // Use the singleton instance

export async function GET() {
  try {
    const users = await db.user.findMany();
    return NextResponse.json(users, { status: 200 }); // Success code
  } catch (error) {
    return NextResponse.json(
      { error: "INTERNAL_SERVER_ERROR", message: "Failed to fetch users" }, 
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const body = await req.json();
  // Logic to create user
  return NextResponse.json({ message: 'User created' }, { status: 201 });
}