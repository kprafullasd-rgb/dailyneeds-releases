// src/utils/whatsapp.js
import { Linking } from "react-native";

const OWNER_PHONE = process.env.EXPO_PUBLIC_OWNER_PHONE || "918921532099";

/**
 * Sends order notification to the shop owner via WhatsApp
 */
export const sendOrderWhatsApp = async ({ items, subtotal, delivery, total, user, paymentMethod, orderId }) => {
  const lines = items
    .map((p) => `  • ${p.name} ×${p.qty}  ₹${p.price * p.qty}`)
    .join("\n");

  const payLabel =
    paymentMethod === "phonepe"
      ? "PhonePe UPI"
      : paymentMethod === "googlepay"
      ? "Google Pay UPI"
      : "Cash on Delivery";

  const message = [
    `🛒 *NEW ORDER — DailyNeeds*`,
    `━━━━━━━━━━━━━━━━━━`,
    `*Order ID:* #${orderId}`,
    ``,
    `*Items:*`,
    lines,
    ``,
    `*Subtotal:* ₹${subtotal}`,
    `*Delivery:* ${delivery === 0 ? "FREE 🎉" : "₹" + delivery}`,
    `*Total:* ₹${total}`,
    ``,
    `*Payment:* ${payLabel}`,
    ``,
    `*Customer:* ${user?.name || "Guest"}`,
    `*Phone:* ${user?.phone || "N/A"}`,
    `*Address:* ${user?.address || "N/A"}`,
    `━━━━━━━━━━━━━━━━━━`,
    `⚡ Please confirm & dispatch!`,
  ].join("\n");

  const url = `https://wa.me/${OWNER_PHONE}?text=${encodeURIComponent(message)}`;

  const canOpen = await Linking.canOpenURL(url);
  if (canOpen) {
    await Linking.openURL(url);
  } else {
    console.warn("WhatsApp not installed");
  }
};

/**
 * Customer support chat
 */
export const openWhatsAppSupport = async (orderIdOrMessage = "") => {
  const message = orderIdOrMessage
    ? `Hi! I have a query about order #${orderIdOrMessage}`
    : `Hi! I need help with my DailyNeeds order.`;

  const url = `https://wa.me/${OWNER_PHONE}?text=${encodeURIComponent(message)}`;
  const canOpen = await Linking.canOpenURL(url);
  if (canOpen) await Linking.openURL(url);
};
