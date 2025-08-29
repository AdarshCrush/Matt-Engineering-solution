import { prisma } from "../../../lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const todos = await prisma.todo.findMany();
    return NextResponse.json({ message: "Success", todos });
  } catch (error) {
    console.error("GET /todolist error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { title, notes } = await req.json();

    if (!title || !notes) {
      return NextResponse.json(
        { error: "Title and notes required" },
        { status: 400 }
      );
    }

    const list = await prisma.todo.create({
      data: { title, notes },
    });

    return NextResponse.json(
      { message: "Todo created", list },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /todolist error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
