import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Hameed Bello — Product Manager & Designer",
    template: "%s — Hameed Bello",
  },
  description:
    "Product Manager & Designer turning operational chaos and complex problems into simple, shipping products. AI-native building, fintech, logistics, and 0→1 product development.",
  metadataBase: new URL("https://hameedbello.com"),
  openGraph: {
    title: "Hameed Bello — Product Manager & Designer",
    description:
      "I turn operational chaos and complex problems into simple, shipping products.",
    siteName: "Hameed Bello",
    type: "website",
    images: ["/images/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hameed Bello — Product Manager & Designer",
    description:
      "I turn operational chaos and complex problems into simple, shipping products.",
    images: ["/images/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-canvas text-ink">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
