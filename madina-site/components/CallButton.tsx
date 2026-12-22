import { Phone } from "lucide-react";
import { site } from "@/lib/site";

// Phones only (CSS hides it on larger screens): one tap to call the clinic.
export default function CallButton({ label }: { label: string }) {
  return (
    <a className="callfab" href={`tel:${site.phone}`} aria-label={`${label} ${site.phoneDisplay}`}>
      <Phone size={24} aria-hidden />
    </a>
  );
}
