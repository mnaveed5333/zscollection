import Footer from "@/components/layout/Footer";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import { WishlistProvider } from "@/context/WishlistContext";
import { CartProvider } from "@/context/CartContext";
export const metadata = {
  title: "ZS Collection – Dress for Every Season",
  description: "Premium fashion for men and women crafted for every season.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* Add suppressHydrationWarning here to ignore extension injections */}
      <body className="antialiased" suppressHydrationWarning>
        <WishlistProvider>
          <CartProvider>
        <Navbar />
        <main>{children}</main>
        <Footer/>
        </CartProvider>
        </WishlistProvider>
      </body>
    </html>
  );
}