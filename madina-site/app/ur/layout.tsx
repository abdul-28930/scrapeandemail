import "@fontsource/noto-naskh-arabic/400.css";
import "@fontsource/noto-naskh-arabic/600.css";
import RootShell, { buildMetadata, viewport as vp } from "@/components/RootShell";

export const metadata = buildMetadata("ur");
export const viewport = vp;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="ur">{children}</RootShell>;
}
