import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jkmurgan.com"),
  title: "JK Murgan Estate | Smart Real Estate in Abuja",
  description:
    "Smart homes, duplexes, and flats across Abuja. Secure, convenient, and built for the future. A subsidiary of JK Murgan Creative Hub LTD.",
  openGraph: {
    title: "JK Murgan Estate | Smart Real Estate in Abuja",
    description:
      "Smart homes, duplexes, and flats across Abuja. Secure, convenient, and built for the future.",
    url: "https://jkmurgan.com",
    siteName: "JK Murgan Estate",
    images: [
      {
        url: "/whatlogo.jpg",
        width: 1200,
        height: 630,
        alt: "JK Murgan Estate Logo",
      },
    ],
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JK Murgan Estate | Smart Real Estate in Abuja",
    description:
      "Smart homes, duplexes, and flats across Abuja.",
    images: ["/whatlogo.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}