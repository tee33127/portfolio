import Link from "next/link";
import Image from "next/image";
import { localizedStudy, type CaseStudy } from "@/lib/case-studies";
import { caseStudyLink } from "@/lib/case-study-content";
import type { Dictionary } from "@/lib/i18n";

// Case study card, used on the homepage and the UX Work page. On the Thai
// site it links to the Thai case study once it exists, and to the English one
// until then.
export default function CaseStudyCard({ t, study }: { t: Dictionary; study: CaseStudy }) {
  const card = localizedStudy(study, t.lang);
  const link = caseStudyLink(t.lang, study.slug);

  return (
    <Link
      href={link.href}
      hrefLang={link.fallbackToEnglish ? "en" : undefined}
      className="group block"
    >
      <div className="overflow-hidden rounded-xl mb-5">
        <Image
          src={study.thumbnail}
          alt=""
          width={800}
          height={500}
          className="w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p lang="en" className="text-lg font-medium text-black dark:text-white leading-snug">
            {study.title}
          </p>
          <p className="text-base text-zinc-600 dark:text-zinc-400 mt-1">{card.subtitle}</p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{card.outcome}</p>
        </div>
        <span className="text-sm text-zinc-600 dark:text-zinc-400 shrink-0 mt-1">
          {study.year}
        </span>
      </div>
    </Link>
  );
}
