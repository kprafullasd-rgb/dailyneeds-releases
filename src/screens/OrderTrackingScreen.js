// src/screens/OrderTrackingScreen.js
import React, { useEffect, useState } from "react";
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator,
} from "react-native";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../config/firebase";
import { openWhatsAppSupport } from "../utils/whatsapp";
import { Colors, Radius, Spacing } from "../config/theme";
import { format } from "date-fns";

const STEPS = [
  { key: "pending",          emoji: "⏳", label: "Order Placed",       sub: "We received your order" },
  { key: "confirmed",        emoji: "✅", label: "Order Confirmed",    sub: "Your order is confirmed" },
  { key: "preparing",        emoji: "👨‍🍳", label: "Being Prepared",    sub: "We are packing your items" },
  { key: "out_for_delivery", emoji: "🛵", label: "Out for Delivery",   sub: "On the way to you!" },
  { key: "delivered",        emoji: "📦", label: "Delivered",          sub: "Enjoy your order!" },
];

const STEP_INDEX = Object.fromEntries(STEPS.map((s, i) => [s.key, i]));

const ETA = {
  pending: "Confirming in ~2 min",
  confirmed: "Preparing in ~3 min",
  preparing: "Dispatching in ~5 min",
  out_for_delivery: "Arriving in ~10 min ⚡",
  delivered: "Delivered!",
  cancelled: "Order cancelled",
};

export default function OrderTrackingScreen({ route, navigation }) {
  const { orderId } = route.params;
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "orders", orderId), (snap) => {
      if (snap.exists()) {
        setOrder({ id: snap.id, ...snap.data() });
      }
      setLoading(false);
    });
    return unsub;
  }, [orderId]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={Colors.gold} size="large" />
      </View>
    );
  }

  if (!order) {
    return (
      <View style={styles.center}>
        <Text style={{ fontSize: 48 }}>😕</Text>
        <Text style={styles.emptyText}>Order not found</Text>
      </View>
    );
  }

  const currentIdx = order.status === "cancelled" ? -1 : (STEP_INDEX[order.status] ?? 0);
  const isCancelled = order.status === "cancelled";
  const date = order.createdAt?.toDate
    ? format(order.createdAt.toDate(), "dd MMM yyyy, hh:mm a")
    : "Just now";

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: Spacing.md, paddingBottom: 60 }} showsVerticalScrollIndicator={false}>

      {/* Header */}
      <View style={styles.headerCard}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.orderId}>Order #{order.id.slice(-6).toUpperCase()}</Text>
            <Text style={styles.orderDate}>{date}</Text>
          </View>
          <View style={[styles.etaBadge, isCancelled && { backgroundColor: "rgba(255,71,87,0.1)", borderColor: "rgba(255,71,87,0.3)" }]}>
            <Text style={[styles.etaText, isCancelled && { color: Colors.red }]}>
              {isCancelled ? "❌ Cancelled" : ETA[order.status] || "Processing…"}
            </Text>
          </View>
        </View>
        <Text style={styles.totalAmt}>₹{order.total}</Text>
        <Text style={styles.payMethod}>
          {order.paymentMethod === "cod" ? "💵 Cash on Delivery"
            : order.paymentMethod === "phonepe" ? "💜 PhonePe UPI"
            : "🔵 Google Pay UPI"}
        </Text>
      </View>

      {/* Timeline */}
      {!isCancelled && (
        <View style={styles.timelineCard}>
          <Text style={styles.sectionLabel}>📍 ORDER PROGRESS</Text>
          {STEPS.map((step, idx) => {
            const done    = idx < currentIdx;
            const active  = idx === currentIdx;
            const pending = idx > currentIdx;
            return (
              <View key={step.key} style={styles.stepRow}>
                {/* Left: dot + line */}
                <View style={styles.stepLeft}>
                  <View style={[
                    styles.stepDot,
                    done   && styles.stepDotDone,
                    active && styles.stepDotActive,
                  ]}>
                    <Text style={{ fontSize: done ? 12 : 16 }}>{done ? "✓" : step.emoji}</Text>
                  </View>
                  {idx < STEPS.length - 1 && (
                    <View style={[styles.stepLine, done && styles.stepLineDone]} />
                  )}
                </View>
                {/* Right: text */}
                <View style={styles.stepContent}>
                  <Text style={[
                    styles.stepLabel,
                    pending && { color: Colors.text3 },
                    active  && { color: Colors.gold },
                  ]}>
                    {step.label}
                  </Text>
                  <Text style={[styles.stepSub, pending && { color: "rgba(255,255,255,0.2)" }]}>
                    {step.sub}
                  </Text>
                </View>
                {active && (
                  <View style={styles.activePill}>
                    <Text style={styles.activePillText}>Now</Text>
                  </View>
                )}
              </View>
            );
          })}
        </View>
      )}

      {/* Delivery info */}
      <View style={styles.infoCard}>
        <Text style={styles.sectionLabel}>📍 DELIVERY DETAILS</Text>
        <Text style={styles.infoName}>{order.customer?.name}</Text>
        <Text style={styles.infoPhone}>{order.customer?.phone}</Text>
        <Text style={styles.infoAddr}>{order.customer?.address || "Koraput, Odisha"}</Text>
      </View>

      {/* Items */}
      <View style={styles.itemsCard}>
        <Text style={styles.sectionLabel}>🛒 ITEMS ({order.items?.length})</Text>
        {order.items?.map((item) => (
          <View key={item.id} style={styles.itemRow}>
            <Text style={styles.itemEmoji}>{item.emoji}</Text>
            <Text style={styles.itemName} numberOfLines={1}>{item.name} ×{item.qty}</Text>
            <Text style={styles.itemPrice}>₹{item.price * item.qty}</Text>
          </View>
        ))}
        <View style={styles.divider} />
        <View style={styles.itemRow}>
          <Text style={{ flex: 1 }} />
          <Text style={styles.itemName}>Total</Text>
          <Text style={[styles.itemPrice, { color: Colors.gold, fontSize: 16 }]}>₹{order.total}</Text>
        </View>
      </View>

      {/* Help */}
      <TouchableOpacity
        onPress={() => openWhatsAppSupport(order.id.slice(-6).toUpperCase())}
        style={styles.helpBtn}
      >
        <Text style={styles.helpBtnText}>💬 Need help? Chat on WhatsApp</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  center: { flex: 1, backgroundColor: Colors.bg, alignItems: "center", justifyContent: "center", gap: 12 },
  emptyText: { fontSize: 18, fontWeight: "700", color: Colors.text2 },
  headerCard: { backgroundColor: Colors.card, borderRadius: Radius.lg, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: Colors.border, gap: 6 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  orderId: { fontSize: 18, fontWeight: "800", color: Colors.text1 },
  orderDate: { fontSize: 11, color: Colors.text3, marginTop: 3 },
  etaBadge: { backgroundColor: "rgba(245,200,66,0.1)", borderWidth: 1, borderColor: "rgba(245,200,66,0.3)", borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  etaText: { fontSize: 12, fontWeight: "700", color: Colors.gold },
  totalAmt: { fontSize: 28, fontWeight: "800", color: Colors.gold },
  payMethod: { fontSize: 13, color: Colors.text2 },
  timelineCard: { backgroundColor: Colors.card, borderRadius: Radius.lg, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: Colors.border },
  sectionLabel: { fontSize: 10, fontWeight: "700", color: Colors.text3, letterSpacing: 2, marginBottom: 16 },
  stepRow: { flexDirection: "row", alignItems: "flex-start", marginBottom: 4 },
  stepLeft: { alignItems: "center", marginRight: 14 },
  stepDot: { width: 38, height: 38, borderRadius: 19, backgroundColor: Colors.bg, borderWidth: 2, borderColor: Colors.border, alignItems: "center", justifyContent: "center" },
  stepDotDone: { backgroundColor: "rgba(16,185,129,0.15)", borderColor: Colors.emerald },
  stepDotActive: { backgroundColor: "rgba(245,200,66,0.15)", borderColor: Colors.gold, shadowColor: Colors.gold, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.6, shadowRadius: 8, elevation: 4 },
  stepLine: { width: 2, height: 28, backgroundColor: Colors.border, marginTop: 2 },
  stepLineDone: { backgroundColor: Colors.emerald },
  stepContent: { flex: 1, paddingTop: 8, paddingBottom: 16 },
  stepLabel: { fontSize: 14, fontWeight: "700", color: Colors.text1 },
  stepSub: { fontSize: 11, color: Colors.text3, marginTop: 2 },
  activePill: { backgroundColor: Colors.gold, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4, marginTop: 8 },
  activePillText: { fontSize: 11, fontWeight: "800", color: "#0a0a0f" },
  infoCard: { backgroundColor: Colors.card, borderRadius: Radius.lg, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: Colors.border, gap: 4 },
  infoName: { fontSize: 15, fontWeight: "700", color: Colors.text1 },
  infoPhone: { fontSize: 13, color: Colors.text2 },
  infoAddr: { fontSize: 12, color: Colors.text3, lineHeight: 18 },
  itemsCard: { backgroundColor: Colors.card, borderRadius: Radius.lg, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: Colors.border, gap: 10 },
  itemRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  itemEmoji: { fontSize: 18, width: 28 },
  itemName: { flex: 1, fontSize: 13, color: Colors.text2, fontWeight: "600" },
  itemPrice: { fontSize: 13, color: Colors.text2, fontWeight: "700" },
  divider: { height: 1, backgroundColor: Colors.border },
  helpBtn: { backgroundColor: "#0d1f14", borderWidth: 1.5, borderColor: `${Colors.whatsapp}50`, borderRadius: Radius.md, paddingVertical: 16, alignItems: "center" },
  helpBtnText: { fontSize: 14, fontWeight: "700", color: Colors.whatsapp },
});
