import type { Metadata } from "next";
import { Onest } from "next/font/google";
import "./globals.css";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://azuo.in"),
  title: "AZUO: engineering products that don't exist yet",
  description:
    "AZUO is an engineering studio. You imagine it, we engineer it, from impossible ideas to production systems. AI systems, industrial AI, voice interfaces, digital twins, and the platforms around them.",
  keywords: [
    "engineering studio",
    "AI systems",
    "industrial AI",
    "voice interfaces",
    "digital twin",
    "product engineering",
  ],
  openGraph: {
    title: "AZUO: engineering products that don't exist yet",
    description:
      "You imagine it. We engineer it. From impossible ideas to production systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={onest.variable}
    >
      <body>
        {children}
      </body>
    </html>
  );
}
