import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "rekoMPASI",
  description: "Rekomendasi MPASI Sesuai Usia Bayi",
  icons: {
    icon: [
      { url: "/images/icon-rekompasi.png", sizes: "32x32", type: "image/png" },
      { url: "/images/icon-rekompasi.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/images/icon-rekompasi.png",
    apple: "/images/icon-rekompasi.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
    </html>
  );
}