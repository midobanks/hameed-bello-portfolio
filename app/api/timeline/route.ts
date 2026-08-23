import { NextResponse } from "next/server";
import { getTimeline } from "@/lib/repository";

export async function GET() {
  try {
    const timeline = await getTimeline();
    return NextResponse.json(timeline);
  } catch {
    return NextResponse.json(
      { error: "Failed to load timeline" },
      { status: 500 },
    );
  }
}
