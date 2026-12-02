import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppLink from "@/components/WhatsAppLink";
import LenisProvider from "@/components/LenisProvider";

export const metadata: Metadata = {
  title: {
    default: "Afro Stanley's Gym | Utawala, Nairobi",
    template: "%s | Afro Stanley's Gym",
  },
  description:
    "Find your rhythm at Afro Stanley's Gym in Utawala, Nairobi. Explore training, group fitness and membership options.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  ),
  openGraph: {
    title: "Afro Stanley's Gym",
    description: "Strength is built together.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body id="top">
        <LenisProvider />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppLink
          floating
          message="Hello Afro Stanley's Gym, I'd like to make an inquiry."
        />
      </body>
    </html>
  );
}
