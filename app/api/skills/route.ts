import { NextResponse } from "next/server";
import { getSkills } from "@/lib/repository";

export async function GET() {
  try {
    const skills = await getSkills();
    return NextResponse.json(skills);
  } catch {
    return NextResponse.json(
      { error: "Failed to load skills" },
      { status: 500 },
    );
  }
}
