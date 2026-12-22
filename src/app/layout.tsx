import type { Metadata, Viewport } from "next";
import { Libre_Caslon_Display, Mona_Sans } from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";
import "./globals.css";

const monaSans = Mona_Sans({
  variable: "--font-mona-sans",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const caslonDisplay = Libre_Caslon_Display({
  variable: "--font-caslon-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s — Tegar Putra Setiawan",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Portofolio Tegar Putra Setiawan",
  authors: [{ name: "Tegar Putra Setiawan" }],
  creator: "Tegar Putra Setiawan",
  keywords: [
    "Tegar Putra Setiawan",
    "Content Creator Semarang",
    "Content Creator Freelance",
    "Konten Promosi TikTok",
    "Konten Instagram",
    "Endorsement",
    "Sistem Informasi UDINUS",
    "Portofolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "id_ID",
    url: "/",
    siteName: "Tegar Putra Setiawan",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    firstName: "Tegar Putra",
    lastName: "Setiawan",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#282C20",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${monaSans.variable} ${caslonDisplay.variable} antialiased`}>
      <body className="min-h-dvh bg-cream text-forest">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
