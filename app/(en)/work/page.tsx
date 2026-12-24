import { dictionaries } from "@/lib/i18n";
import { bilingualPageMetadata } from "@/lib/metadata";
import WorkView from "@/app/components/WorkView";

const t = dictionaries.en;

export const metadata = bilingualPageMetadata(t, "work");

export default function Work() {
  return <WorkView t={t} />;
}
