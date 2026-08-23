import { NextResponse } from "next/server";
import { getCaseStudy } from "@/lib/repository";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function GET(_request: Request, { params }: Props) {
  try {
    const { slug } = await params;
    const study = await getCaseStudy(slug);
    if (!study) {
      return NextResponse.json(
        { error: "Case study not found" },
        { status: 404 },
      );
    }
    return NextResponse.json(study);
  } catch {
    return NextResponse.json(
      { error: "Failed to load case study" },
      { status: 500 },
    );
  }
}
