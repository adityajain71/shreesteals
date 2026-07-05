import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "SteelForce PEB | Industrial Excellence & Fabrication",
    template: "%s | STEELFORCE PEB",
  },
  description:
    "SteelForce Fabrication delivers precision-engineered Pre-Engineered Buildings, heavy industrial structures, and structural steel solutions across India.",
  keywords: ["pre-engineered buildings", "PEB", "structural steel", "industrial fabrication"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body style={{ backgroundColor: "#fcf9f8", color: "#1c1b1b", fontFamily: '"Source Sans 3", sans-serif', overflowX: "hidden" }}>
        <Navbar />
        <div style={{ marginTop: "80px" }}>{children}</div>
        <Footer />
      </body>
    </html>
  );
}
