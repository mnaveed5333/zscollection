"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import CheckoutSummary from "@/components/checkout/CheckoutSummary";

export default function CheckoutPage() {
  const { cart, subtotal, clearCart } = useCart();
  const router = useRouter();

  const [form, setForm] = useState({
    email: "", firstName: "", lastName: "", phone: "", street: "", city: "", province: "", postal: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [screenshot, setScreenshot] = useState(null);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleOrder = () => {
    // Optional: Add form field validations here before proceeding
    clearCart();
    router.push("/order-confirmed");
  };

  return (
    <div className="min-h-screen bg-cream selection:bg-gold/10 selection:text-gold">
      {/* Breadcrumb Navigation */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-24 pt-8 pb-2">
        <div className="flex items-center gap-2.5 font-sans text-[11px] uppercase tracking-wider text-mid-text">
          <Link href="/" className="hover:text-gold transition-colors">Home</Link>
          <span className="text-mid-text/40">/</span>
          <Link href="/cart" className="hover:text-gold transition-colors">Cart</Link>
          <span className="text-mid-text/40">/</span>
          <span className="text-dark-text font-semibold">Checkout</span>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-24 py-6 grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        
        {/* Left Side: Address Details */}
        <div className="lg:col-span-2">
          <CheckoutForm form={form} onChange={handleChange} />
        </div>

        {/* Right Side: Order Summary + Payments + Place Order Action */}
        <div className="lg:col-span-1 lg:sticky lg:top-8">
          <CheckoutSummary 
            cart={cart} 
            total={subtotal} 
            paymentMethod={paymentMethod}
            setPaymentMethod={setPaymentMethod}
            screenshot={screenshot}
            setScreenshot={setScreenshot}
            onPlaceOrder={handleOrder}
          />
        </div>

      </div>
    </div>
  );
}