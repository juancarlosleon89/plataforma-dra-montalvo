import { Marco } from "@/components/sitio/Marco";

export const revalidate = 60;

export default function SitioLayout({ children }: { children: React.ReactNode }) {
  return <Marco>{children}</Marco>;
}
