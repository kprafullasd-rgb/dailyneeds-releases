// src/screens/OrderSuccessScreen.js
import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Animated } from "react-native";
import { Colors, Radius, Spacing } from "../config/theme";
import { openWhatsAppSupport } from "../utils/whatsapp";

export default function OrderSuccessScreen({ navigation, route }) {
  const { order } = route.params || {};
  const bounce = useRef(new Animated.Value(0)).current;
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(bounce, { toValue: 1, friction: 4, tension: 60, useNativeDriver: true }),
      Animated.timing(fade, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]).start();
  }, []);

  const orderId = order?.orderId?.slice(-6)?.toUpperCase() || "------";

  const details = [
    ["🧾", "Order ID", `#${orderId}`],
    ["💰", "Total Paid", `₹${order?.total || 0}`],
    ["💳", "Payment", order?.paymentMethod === "cod" ? "Cash on Delivery" : order?.paymentMethod === "phonepe" ? "PhonePe UPI" : "Google Pay UPI"],
    ["⚡", "Estimated ETA", "10–15 minutes"],
  ];

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.inner, { opacity: fade }]}>
        <Animated.Text style={[styles.emoji, { transform: [{ scale: bounce }] }]}>🎉</Animated.Text>
        <Text style={styles.title}>Order Confirmed!</Text>
        <Text style={styles.subtitle}>Your groceries are on their way ⚡</Text>

        <View style={styles.card}>
          {details.map(([ic, label, value]) => (
            <View key={label} style={styles.row}>
              <Text style={styles.rowLabel}>{ic} {label}</Text>
              <Text style={styles.rowValue}>{value}</Text>
            </View>
          ))}
          {order?.customer?.address && (
            <View style={[styles.row, { alignItems: "flex-start" }]}>
              <Text style={styles.rowLabel}>📍 Address</Text>
              <Text style={[styles.rowValue, { flex: 1, textAlign: "right", marginLeft: 12 }]} numberOfLines={2}>
                {order.customer.address}
              </Text>
            </View>
          )}
        </View>

        <TouchableOpacity onPress={() => openWhatsAppSupport(orderId)} style={styles.waBtn}>
          <Text style={{ fontSize: 22 }}>💬</Text>
          <View>
            <Text style={styles.waBtnText}>Track on WhatsApp</Text>
            <Text style={styles.waBtnSub}>+91 89215 32099</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.reset({ index: 0, routes: [{ name: "Main" }] })}
          style={styles.continueBtn}>
          <Text style={styles.continueBtnText}>Continue Shopping</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg, justifyContent: "center", padding: Spacing.lg },
  inner: { alignItems: "center", gap: Spacing.md },
  emoji: { fontSize: 80, marginBottom: 8 },
  title: { fontSize: 32, fontWeight: "800", color: Colors.gold, textAlign: "center" },
  subtitle: { fontSize: 15, color: Colors.text2, textAlign: "center", marginBottom: 8 },
  card: { width: "100%", backgroundColor: Colors.card, borderRadius: Radius.lg, padding: 20, borderWidth: 1, borderColor: Colors.border, gap: 12 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  rowLabel: { fontSize: 13, color: Colors.text3 },
  rowValue: { fontSize: 13, fontWeight: "700", color: Colors.text1 },
  waBtn: {
    flexDirection: "row", alignItems: "center", gap: 12,
    width: "100%", backgroundColor: "#0d1f14",
    borderWidth: 1, borderColor: `${Colors.whatsapp}40`,
    borderRadius: Radius.md, padding: 16,
  },
  waBtnText: { fontWeight: "700", fontSize: 15, color: Colors.whatsapp },
  waBtnSub: { fontSize: 12, color: Colors.text3, marginTop: 2 },
  continueBtn: {
    width: "100%", backgroundColor: Colors.glass, borderWidth: 1, borderColor: Colors.border,
    borderRadius: Radius.md, paddingVertical: 14, alignItems: "center",
  },
  continueBtnText: { fontWeight: "600", fontSize: 15, color: Colors.text1 },
});
