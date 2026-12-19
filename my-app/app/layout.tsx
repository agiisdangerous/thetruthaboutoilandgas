import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Truth About Oil and Gas",
  description: "Exposing the realities of the oil and gas industry.",
  icons: {
    icon: "/img/oilandgas.png",
    shortcut: "/img/oilandgas.png",
    apple: "/img/oilandgas.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&family=Roboto:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body id="top">
        {children}
        <a href="#top" className="back-to-top" aria-label="Back to top">
          <img src="/img/arrow141.png" alt="" />
        </a>
      </body>
    </html>
  );
}
