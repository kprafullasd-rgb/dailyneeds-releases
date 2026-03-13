// src/context/CartContext.js
import React, { createContext, useContext, useReducer, useMemo, useState } from "react";

const CartContext = createContext({});
export const useCart = () => useContext(CartContext);

// ── Promo Codes ───────────────────────────────────────────
const PROMO_CODES = {
  WELCOME10: { type: "percent", value: 10, label: "10% off your order 🎉" },
  KORAPUT20: { type: "percent", value: 20, label: "20% off for Koraput locals 🏘️" },
  DAILY15:   { type: "flat",    value: 15, label: "₹15 flat discount 💸" },
  FREEDEL:   { type: "delivery", value: 0, label: "Free delivery on this order 🚚" },
  FIRST50:   { type: "flat",    value: 50, label: "₹50 off on your first order 🛍️" },
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD": {
      const existing = state[action.product.id] || 0;
      return { ...state, [action.product.id]: existing + 1 };
    }
    case "REMOVE": {
      const existing = state[action.product.id] || 0;
      if (existing <= 1) {
        const next = { ...state };
        delete next[action.product.id];
        return next;
      }
      return { ...state, [action.product.id]: existing - 1 };
    }
    case "CLEAR":
      return {};
    case "SET_QTY":
      if (action.qty <= 0) {
        const next = { ...state };
        delete next[action.id];
        return next;
      }
      return { ...state, [action.id]: action.qty };
    default:
      return state;
  }
};

export const CartProvider = ({ children, products }) => {
  const [cart, dispatch] = useReducer(cartReducer, {});
  const [promoCode, setPromoCode]   = useState("");
  const [promoData, setPromoData]   = useState(null); // { type, value, label }
  const [promoError, setPromoError] = useState("");

  const addToCart     = (product) => dispatch({ type: "ADD", product });
  const removeFromCart = (product) => dispatch({ type: "REMOVE", product });
  const clearCart     = () => { dispatch({ type: "CLEAR" }); removePromo(); };
  const setQty        = (id, qty) => dispatch({ type: "SET_QTY", id, qty });

  const applyPromo = (code) => {
    const trimmed = code.trim().toUpperCase();
    const promo = PROMO_CODES[trimmed];
    if (!promo) {
      setPromoError("Invalid promo code. Try WELCOME10 or FREEDEL.");
      setPromoData(null);
      return false;
    }
    setPromoCode(trimmed);
    setPromoData(promo);
    setPromoError("");
    return true;
  };

  const removePromo = () => {
    setPromoCode("");
    setPromoData(null);
    setPromoError("");
  };

  const cartItems = useMemo(
    () => products.filter((p) => cart[p.id] > 0).map((p) => ({ ...p, qty: cart[p.id] })),
    [cart, products]
  );

  const cartCount = useMemo(
    () => Object.values(cart).reduce((a, b) => a + b, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((s, p) => s + p.price * p.qty, 0),
    [cartItems]
  );

  const baseDelivery = subtotal >= 299 ? 0 : 40;

  // Apply promo discount
  const promoDiscount = useMemo(() => {
    if (!promoData) return 0;
    if (promoData.type === "percent") return Math.round(subtotal * promoData.value / 100);
    if (promoData.type === "flat")    return Math.min(promoData.value, subtotal);
    return 0;
  }, [promoData, subtotal]);

  const delivery = promoData?.type === "delivery" ? 0 : baseDelivery;
  const total    = Math.max(0, subtotal - promoDiscount + delivery);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartItems,
        cartCount,
        subtotal,
        delivery,
        total,
        promoCode,
        promoData,
        promoDiscount,
        promoError,
        applyPromo,
        removePromo,
        addToCart,
        removeFromCart,
        clearCart,
        setQty,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
