import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Toaster } from "sonner";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { UserProfileProvider } from "@/context/UserProfileContext";
import Header from "@/components/header/Header";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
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
      <body className={`${inter.className} ${inter.variable} ${playfair.variable} antialiased`}>
        <AuthProvider>
          <UserProfileProvider>
            <CartProvider>
              <Header />
              <main className="pt-20">{children}</main>
              <Toaster position="top-right" richColors />
            </CartProvider>
          </UserProfileProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
