import type { Metadata, Viewport } from "next";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingBottomNav } from "@/components/layout/FloatingBottomNav";
import { getAllArticles } from "@/lib/content";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
  SILOS,
} from "@/lib/site";

export const viewport: Viewport = {
  themeColor: "#f0efef",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: `${SITE_NAME} Studio Editorial` }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const searchEntries = getAllArticles().map((article) => ({
    title: article.frontmatter.title,
    description: article.frontmatter.description,
    urlPath: article.urlPath,
    siloLabel: SILOS[article.silo].shortLabel,
  }));

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col overflow-x-clip bg-page-mist text-ink antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingBottomNav entries={searchEntries} />
      </body>
    </html>
  );
}
