import { caseStudies } from "@/lib/case-studies";
import type { Dictionary } from "@/lib/i18n";
import CaseStudyCard from "./CaseStudyCard";

// UX Work page for both languages: every case study in lib/case-studies.ts.
export default function WorkView({ t }: { t: Dictionary }) {
  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight mb-10">{t.work.heading}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
        {caseStudies.map((study) => (
          <CaseStudyCard key={study.slug} t={t} study={study} />
        ))}
      </div>
    </div>
  );
}
