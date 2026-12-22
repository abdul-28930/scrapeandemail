import "@fontsource/noto-sans-tamil/400.css";
import "@fontsource/noto-sans-tamil/600.css";
import RootShell, { buildMetadata, viewport as vp } from "@/components/RootShell";

export const metadata = buildMetadata("ta");
export const viewport = vp;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="ta">{children}</RootShell>;
}
