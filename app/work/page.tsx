import type { Metadata } from "next";
import { WorkGrid } from "@/components/WorkGrid";
import { getCaseStudies } from "@/lib/repository";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected case studies across fintech, AI, logistics, mobility and more — PRDs, UX audits, teardowns and 0→1 product builds.",
};

export default async function WorkPage() {
  const studies = await getCaseStudies();

  return (
    <>
      <section className="px-5 pb-10 pt-16 sm:px-6 md:pt-24">
        <div className="mx-auto max-w-[1200px]">
          <span className="inline-flex rounded-[12px] bg-ember px-2 py-0.5 text-[12px] font-medium text-snow">
            Work
          </span>
          <h1 className="text-heading-lg mt-4 text-ink md:max-w-3xl">
            Selected work across fintech, logistics &amp; AI
          </h1>
          <p className="mt-5 max-w-2xl text-body-lg text-fog">
            PRDs, UX audits, teardowns and 0→1 product builds — each one
            measured by the outcome it shipped, not the output it produced.
          </p>
        </div>
      </section>

      <section className="px-5 pb-10 sm:px-6">
        <div className="mx-auto max-w-[1200px]">
          <WorkGrid studies={studies} />
        </div>
      </section>
    </>
  );
}
