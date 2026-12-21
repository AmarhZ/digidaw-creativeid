import type { Metadata } from "next";
import "@fontsource-variable/inter/wght.css";
import "@fontsource/chakra-petch/latin-500.css";
import "@fontsource/chakra-petch/latin-600.css";
import "@fontsource/chakra-petch/latin-700.css";
import "./styles/index.css";
import { getSettings } from "@/lib/content";
import { siteUrl } from "@/lib/site/url";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return { metadataBase: new URL(siteUrl()), title: s.metaTitle, description: s.metaDescription, openGraph: { title: s.metaTitle, description: s.metaDescription, type: "website", locale: "id_ID" }, twitter: { card: "summary_large_image" } };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
