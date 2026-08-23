import { NextResponse } from "next/server";
import { getProjects } from "@/lib/repository";

export async function GET() {
  try {
    const projects = await getProjects();
    return NextResponse.json(projects);
  } catch {
    return NextResponse.json(
      { error: "Failed to load projects" },
      { status: 500 },
    );
  }
}
