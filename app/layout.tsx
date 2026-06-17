import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Review: Map e Desestruturação de Arrays | Exercícios Interativos",
  description:
    "24 exercícios interativos sobre Map, Desestruturação de Arrays e operador Rest/Spread em JavaScript. Aprenda map, destructuring, spread, rest e muito mais.",
  keywords: [
    "map",
    "desestruturação",
    "arrays",
    "javascript",
    "exercícios",
    "programação",
    "rest operator",
    "spread",
    "react",
    "next.js",
  ],
  authors: [{ name: "map-destruturing-arrays-review" }],
  openGraph: {
    title: "Review: Map e Desestruturação de Arrays",
    description:
      "24 exercícios interativos sobre Map, Desestruturação de Arrays e operador Rest/Spread em JavaScript",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
        <script dangerouslySetInnerHTML={{
          __html: `(function(){try{var t=localStorage.getItem("theme");if(!t||t!=="dark"&&t!=="light")t="dark";document.documentElement.classList.add(t)}catch(e){}})()`
        }} />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
