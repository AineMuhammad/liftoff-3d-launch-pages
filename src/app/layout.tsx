import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { earlyInteractionScript } from "@/lib/early-interaction";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Liftoff — 3D launch landing pages", template: "%s" },
  description: "Four scroll-driven 3D landing page templates for product launches.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d12" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body data-theme="system">
        <script dangerouslySetInnerHTML={{ __html: earlyInteractionScript }} />
        {children}
      </body>
    </html>
  );
}
