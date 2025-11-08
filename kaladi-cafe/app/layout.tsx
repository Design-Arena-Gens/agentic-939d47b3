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
  title: "Jammu Kaladi Cafe | Jammu's Kaladi in Greater Noida Extension",
  description:
    "Discover Jammu Kaladi Cafe in Greater Noida Extension - celebrating Jammu's iconic Kaladi cheese with woodfired pizzas, stuffed burgers, artisanal drinks, and community experiences.",
  openGraph: {
    title: "Jammu Kaladi Cafe | Jammu's Kaladi in Greater Noida Extension",
    description:
      "Taste Jammu's legendary Kaladi cheese in gourmet pizzas, burgers, and street-style plates at Jammu Kaladi Cafe, Greater Noida Extension.",
    url: "https://agentic-939d47b3.vercel.app",
    siteName: "Jammu Kaladi Cafe",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jammu Kaladi Cafe | Jammu's Kaladi in Greater Noida Extension",
    description:
      "Indulge in woodfired Kaladi pizzas, smoky burgers, street-style platters, and artisanal drinks crafted with Jammu's Kaladi cheese.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-transparent`}
      >
        {children}
      </body>
    </html>
  );
}
