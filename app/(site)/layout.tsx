import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getSettings } from "@/lib/content";

// Halaman publik dibuat statis dan disegarkan otomatis (ISR); admin membersihkan cache saat menyimpan.
export const revalidate = 300;

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter settings={settings} />
    </>
  );
}
