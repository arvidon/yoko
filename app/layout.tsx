import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({subsets: ["latin"]})

export const metadata: Metadata = {
  title: "Yoko - Share Your Creations, Discover New Launches",
  description: "A community platform for creators to showcase their apps, AI tools, SaaS products, and creative projects. Authentic Launches, real builders, genuine feedback.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.className} ${outfit.className}`}
    >
      <body>
        <header>Yoko</header>
        {children}
        <footer>yoko Inc. All Rights Reserved.</footer>
      </body>
    </html>
  );
}
