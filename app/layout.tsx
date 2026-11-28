import "@/styles/globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Navigation } from "@/components/molecules/navigation";
import { Providers } from "@/components/molecules/providers";
import { MobileNavWrapper } from "@/components/molecules/mobile-nav-wrapper";

// Inter — matches animations.dev (headings + body)
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

// Code font
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

// Accent serif for special elements
const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  width: "device-width",
};

export const metadata: Metadata = {
  title: "Abhay Bhardwaj - Software Engineer",
  description:
    "Fullstack Software Engineer 2 at HROne, based in Noida, India. 3+ years shipping React, Next.js and FastAPI to production — no-code platforms, workflow engines and RBAC systems.",
  keywords: [
    "Software Engineer",
    "Full Stack Developer",
    "React",
    "Node.js",
    "TypeScript",
    "Platform Engineering",
  ],
  authors: [{ name: "Abhay Bhardwaj" }],
  metadataBase: new URL("https://abhaybhardwaj.in"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${geistMono.variable} ${instrumentSerif.variable} font-sans antialiased`}
      >
        <Providers>
          <div className="relative bg-background">
            <Navigation />
            {children}
            <MobileNavWrapper />
          </div>
        </Providers>
      </body>
    </html>
  );
}
