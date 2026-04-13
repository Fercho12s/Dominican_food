import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";
import Header from "@/components/header/Header";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aureon Restaurant",
  description: "Dominican Food - Fresco & bueno",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} ${inter.variable} antialiased`}>
        <Header />
        <CartProvider>
          <main className="pt-20">{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}
