import { NextResponse } from "next/server";
import { getCertifications } from "@/lib/repository";

export async function GET() {
  try {
    const certifications = await getCertifications();
    return NextResponse.json(certifications);
  } catch {
    return NextResponse.json(
      { error: "Failed to load certifications" },
      { status: 500 },
    );
  }
}
