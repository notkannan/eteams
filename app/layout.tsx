import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "eteams — Something Exciting is Coming",
  description:
    "eteams is rebranding. We connect top IT talent with world-class companies. Our new site is launching soon.",
  keywords: [
    "IT staffing",
    "tech recruitment",
    "contract placements",
    "executive search",
    "eteams",
  ],
  openGraph: {
    title: "eteams — Something Exciting is Coming",
    description:
      "We're rebranding and will be back soon. Stay tuned for the new eteams.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
