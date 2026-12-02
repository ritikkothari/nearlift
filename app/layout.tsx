import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const FAVICON =
  "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cpath%20d%3D%22M32%203C19.8%203%2010%2012.6%2010%2024.6%2010%2040.4%2032%2061%2032%2061S54%2040.4%2054%2024.6C54%2012.6%2044.2%203%2032%203Z%22%20fill%3D%22%231f6f5c%22/%3E%3Cpath%20d%3D%22M32%2012.5%2043%2024h-6.6v11.5h-8.8V24H21Z%22%20fill%3D%22%23fff%22/%3E%3C/svg%3E";

export const metadata: Metadata = {
  title: "NearLift – Grow with the People Near You",
  description:
    "Local marketing reports, 4-week plans, Instagram, offline and website help for small businesses.",
  icons: { icon: FAVICON },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The page script changes lang/dir and body data attributes at runtime.
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap"
        />
      </head>
      <body suppressHydrationWarning>
        {children}
        {/* Excel export library used by the "Download .xlsx" buttons */}
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
