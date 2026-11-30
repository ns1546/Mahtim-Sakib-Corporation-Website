import type { Metadata } from "next";
import { Inter, Fragment_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-mahtim-sans",
  weight: ["400", "500", "600", "700"],
});

const fragmentMono = Fragment_Mono({
  subsets: ["latin"],
  variable: "--font-mahtim-mono",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Mahtim Inc. Ltd. | Magic, in the Making",
  description:
    "Performing arts, Digital Contents, Audio and Visual Content Production, Distribution and Promotion. Founded by Mahtim Shakib Rahman.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fragmentMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-white text-[#090A0F] antialiased selection:bg-[#D91B1B] selection:text-white">
        {children}
      </body>
    </html>
  );
}
