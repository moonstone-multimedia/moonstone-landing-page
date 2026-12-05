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
  title: "Moonstone Multimedia",
  description: "Something is happening on 21.12.2026. Save your spot.",
};

// The Figma desktop frame is 1024 wide: past that, zoom the page so it grows with the screen (at 60% of its rate, so it stays comfortable) instead of floating in margins.
const scaleScript = `(function(){var d=document.documentElement;function f(){var w=window.innerWidth;d.style.zoom=w>1024?String(1+(w/1024-1)*0.6):""}f();addEventListener("resize",f)})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: scaleScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
