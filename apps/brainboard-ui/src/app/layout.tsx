import type { Metadata } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/theme/ThemeProvider";

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-dm-serif",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sketchdraw.app"),
  title: {
    default: "Sketchdraw - Think. Sketch. Build.",
    template: "%s - Sketchdraw",
  },
  description:
    "Sketchdraw is a collaborative whiteboard for thinking, sketching, planning, and building ideas together in real time.",
  applicationName: "Sketchdraw",
  keywords: [
    "Sketchdraw",
    "collaborative whiteboard",
    "online whiteboard",
    "brainstorming",
    "visual collaboration",
    "team collaboration",
  ],
  openGraph: {
    type: "website",
    siteName: "Sketchdraw",
    title: "Sketchdraw - Think. Sketch. Build.",
    description:
      "Sketchdraw is a collaborative whiteboard for thinking, sketching, planning, and building ideas together in real time.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sketchdraw - Think. Sketch. Build.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sketchdraw - Think. Sketch. Build.",
    description:
      "Sketchdraw is a collaborative whiteboard for thinking, sketching, planning, and building ideas together in real time.",
    images: ["/og-image.jpg"],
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
      data-theme="dark"
      className={`${inter.variable} ${dmSerifDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--bg-page)] font-sans text-[var(--text-primary)] transition-colors duration-200">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
