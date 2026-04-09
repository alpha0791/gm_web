import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "DROPZONE — Free Fire Tournament Platform",
    template: "%s | DROPZONE",
  },
  description: "India's premier Free Fire tournament hosting platform. Join solo, duo, and squad tournaments. Pick your slot, compete, and win.",
  keywords: ["Free Fire", "tournament", "esports", "solo tournament", "FF tournament", "DROPZONE"],
  openGraph: {
    type: "website",
    siteName: "DROPZONE",
    title: "DROPZONE — Free Fire Tournament Platform",
    description: "India's premier Free Fire tournament hosting platform.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
