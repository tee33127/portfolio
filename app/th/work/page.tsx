import { dictionaries } from "@/lib/i18n";
import { bilingualPageMetadata } from "@/lib/metadata";
import WorkView from "@/app/components/WorkView";

const t = dictionaries.th;

export const metadata = bilingualPageMetadata(t, "work");

export default function ThaiWork() {
  return <WorkView t={t} />;
}
