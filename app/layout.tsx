import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Shree Steel Processors | Precision Steel Fabrication & PEB Solutions",
    template: "%s | Shree Steel Processors",
  },
  description:
    "Shree Steel Processors delivers precision-engineered Pre-Engineered Buildings, structural steel fabrication, solar mounting structures, and heavy industrial components across India.",
  keywords: [
    "steel fabrication",
    "pre-engineered buildings",
    "PEB manufacturer",
    "structural steel",
    "solar mounting structures",
    "crane girders",
    "industrial fabrication",
    "Pune",
    "India",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Shree Steel Processors",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600;700;800&family=Source+Sans+3:wght@400;600&family=JetBrains+Mono:wght@500&family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ backgroundColor: "#fcf9f8", color: "#1c1b1b", fontFamily: '"Source Sans 3", sans-serif', overflowX: "hidden" }}>
        <Navbar />
        <div style={{ marginTop: "80px" }}>{children}</div>
        <Footer />
      </body>
    </html>
  );
}
