import { NextResponse } from "next/server";
import { getCaseStudies } from "@/lib/repository";

export async function GET() {
  try {
    const studies = await getCaseStudies();
    return NextResponse.json(studies);
  } catch {
    return NextResponse.json(
      { error: "Failed to load case studies" },
      { status: 500 },
    );
  }
}
