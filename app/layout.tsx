import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import { ABOUT, SITE } from "./components/company";
import "./globals.css";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
});

const title = "AZUO: custom AI software engineering studio";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: title, template: "%s | AZUO" },
  description: ABOUT,
  applicationName: "AZUO",
  robots: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  openGraph: { siteName: "AZUO", type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#f6faf8" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={onest.variable}>
      <body>{children}</body>
    </html>
  );
}
