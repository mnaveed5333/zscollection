"use client";
import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product, options = {}) => {
    setCart((prev) => {
      const key = `${product.id}-${options.color || ""}-${options.size || ""}`;
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => i.key === key ? { ...i, quantity: i.quantity + (options.quantity || 1) } : i);
      }
      return [...prev, { ...product, ...options, key, quantity: options.quantity || 1 }];
    });
  };

  const removeFromCart = (key) => setCart((prev) => prev.filter((i) => i.key !== key));

  const updateQuantity = (key, qty) => {
    if (qty < 1) return removeFromCart(key);
    setCart((prev) => prev.map((i) => i.key === key ? { ...i, quantity: qty } : i));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = cart.reduce((sum, i) => {
    const price = parseInt(i.price?.replace(/[^0-9]/g, "") || 0);
    return sum + price * i.quantity;
  }, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, subtotal }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);