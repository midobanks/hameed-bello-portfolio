import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Rails } from "@/components/site/Rails";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import { Toast } from "@/components/site/Toast";
import { ShareSheet } from "@/components/site/ShareSheet";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-space",
  display: "swap",
});

const prePaintScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t)}catch(e){}try{if(location.pathname==='/'&&!sessionStorage.getItem('hb-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('intro-on','loading')}}catch(e){}})();`;

export const metadata: Metadata = {
  title: {
    default: "Hameed Bello — Product Manager & Designer",
    template: "%s — Hameed Bello",
  },
  description:
    "Hameed Bello is a Product Manager and Designer in Hannover, Germany. He turns complex operational problems into intuitive products — and builds the next ones himself with an AI-native workflow. 0→1 products, fintech, logistics and operations.",
  metadataBase: new URL("https://hameedbello.com"),
  openGraph: {
    title: "Hameed Bello — Product Manager & Designer",
    description:
      "A Product Mind. A Designer's Eye. A Builder's Hands. I turn complex operational problems into products people use.",
    siteName: "Hameed Bello",
    type: "website",
    url: "https://hameedbello.com",
    images: ["/images/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hameed Bello — Product Manager & Designer",
    description:
      "A Product Mind. A Designer's Eye. A Builder's Hands. I turn complex operational problems into products people use.",
    images: ["/images/og.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@500,700&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: prePaintScript }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ScrollReveal />
        <Rails />
        <Navbar />
        <main id="main" className="site-main">
          {children}
        </main>
        <Footer />
        <Toast />
        <ShareSheet />
      </body>
    </html>
  );
}
