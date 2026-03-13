// src/utils/orders.js
import { collection, addDoc, updateDoc, doc, query, where, orderBy, getDocs, onSnapshot, serverTimestamp } from "firebase/firestore";
import { db } from "../config/firebase";

/**
 * Place a new order in Firestore
 */
export const placeOrder = async ({ items, subtotal, delivery, total, user, paymentMethod, paymentId }) => {
  const orderData = {
    items: items.map((p) => ({
      id: p.id,
      name: p.name,
      price: p.price,
      qty: p.qty,
      unit: p.unit,
      emoji: p.emoji,
    })),
    subtotal,
    delivery,
    total,
    customer: {
      uid: user?.uid || null,
      name: user?.name || "Guest",
      phone: user?.phone || "",
      email: user?.email || "",
      address: user?.address || "",
      location: user?.location || null,
    },
    paymentMethod,
    paymentId: paymentId || null,
    status: "pending", // pending | confirmed | preparing | out_for_delivery | delivered | cancelled
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, "orders"), orderData);
  return { orderId: docRef.id, ...orderData };
};

/**
 * Get orders for a specific user (real-time)
 */
export const subscribeUserOrders = (uid, callback) => {
  const q = query(
    collection(db, "orders"),
    where("customer.uid", "==", uid),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(q, (snap) => {
    const orders = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    callback(orders);
  });
};

/**
 * Get ALL orders for admin (real-time)
 */
export const subscribeAllOrders = (callback) => {
  const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snap) => {
    const orders = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    callback(orders);
  });
};

/**
 * Update order status (admin)
 */
export const updateOrderStatus = async (orderId, status) => {
  await updateDoc(doc(db, "orders", orderId), {
    status,
    updatedAt: serverTimestamp(),
  });
};

export const ORDER_STATUSES = [
  { key: "pending", label: "Pending", color: "#F5C842", emoji: "⏳" },
  { key: "confirmed", label: "Confirmed", color: "#1a73e8", emoji: "✅" },
  { key: "preparing", label: "Preparing", color: "#f97316", emoji: "👨‍🍳" },
  { key: "out_for_delivery", label: "Out for Delivery", color: "#8b5cf6", emoji: "🛵" },
  { key: "delivered", label: "Delivered", color: "#10B981", emoji: "📦" },
  { key: "cancelled", label: "Cancelled", color: "#FF4757", emoji: "❌" },
];
