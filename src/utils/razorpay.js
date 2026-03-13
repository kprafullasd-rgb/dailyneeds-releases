// src/utils/razorpay.js
// ─────────────────────────────────────────────────────────
// SETUP:
// 1. Create account at https://razorpay.com
// 2. Go to Settings → API Keys → Generate Test Key
// 3. Replace YOUR_RAZORPAY_KEY_ID with your actual key
// 4. For production: switch from Test mode to Live mode in Razorpay dashboard
// ─────────────────────────────────────────────────────────

import RazorpayCheckout from "react-native-razorpay";

const RAZORPAY_KEY_ID = process.env.EXPO_PUBLIC_RAZORPAY_KEY_ID || "YOUR_RAZORPAY_KEY_ID";

/**
 * Opens Razorpay payment sheet and returns payment result
 * @param {Object} opts
 * @param {number} opts.amount  - Amount in PAISE (₹1 = 100 paise)
 * @param {string} opts.orderId - Razorpay order ID from your backend
 * @param {Object} opts.user    - { name, email, phone }
 * @param {string} opts.description
 */
export const openRazorpayCheckout = ({ amount, orderId, user, description }) => {
  return new Promise((resolve, reject) => {
    const options = {
      description: description || "DailyNeeds Grocery Order",
      image: "https://i.imgur.com/3g7nmJC.png", // Replace with your logo URL
      currency: "INR",
      key: RAZORPAY_KEY_ID,
      amount: amount * 100, // convert ₹ to paise
      order_id: orderId || "", // optional: pass Razorpay order_id from backend
      name: "DailyNeeds",
      prefill: {
        email: user?.email || "",
        contact: user?.phone || "",
        name: user?.name || "",
      },
      theme: { color: "#F5C842" },
    };

    RazorpayCheckout.open(options)
      .then((data) => {
        // data = { razorpay_payment_id, razorpay_order_id, razorpay_signature }
        resolve({ success: true, paymentId: data.razorpay_payment_id, data });
      })
      .catch((error) => {
        // error.code == 2 means user cancelled
        if (error.code === 2) {
          resolve({ success: false, cancelled: true });
        } else {
          reject(error);
        }
      });
  });
};

/**
 * Formats amount for display
 */
export const formatCurrency = (amount) => `₹${amount.toLocaleString("en-IN")}`;
