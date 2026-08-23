import { NextResponse } from "next/server";
import { getEducation } from "@/lib/repository";

export async function GET() {
  try {
    const education = await getEducation();
    return NextResponse.json(education);
  } catch {
    return NextResponse.json(
      { error: "Failed to load education" },
      { status: 500 },
    );
  }
}
