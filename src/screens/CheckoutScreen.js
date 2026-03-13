// src/screens/CheckoutScreen.js
import React, { useState } from "react";
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Alert, ActivityIndicator, TextInput,
} from "react-native";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { placeOrder } from "../utils/orders";
import { sendOrderWhatsApp } from "../utils/whatsapp";
import { Colors, Radius, Spacing } from "../config/theme";

const PAY_OPTIONS = [
  { id: "phonepe",   label: "PhonePe",          sub: "UPI Payment",       emoji: "💜", color: "#5f259f" },
  { id: "googlepay", label: "Google Pay",        sub: "UPI Payment",       emoji: "🔵", color: "#1a73e8" },
  { id: "cod",       label: "Cash on Delivery",  sub: "Pay when delivered",emoji: "💵", color: Colors.emerald },
];

function PromoSection() {
  const { promoCode, promoData, promoError, promoDiscount, applyPromo, removePromo } = useCart();
  const [input, setInput] = useState("");

  const handleApply = () => {
    if (!input.trim()) return;
    applyPromo(input);
    setInput("");
  };

  if (promoData) {
    return (
      <View style={styles.promoApplied}>
        <Text style={styles.promoAppliedIcon}>🎉</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.promoAppliedCode}>{promoCode} applied!</Text>
          <Text style={styles.promoAppliedLabel}>{promoData.label}</Text>
          {promoDiscount > 0 && <Text style={styles.promoSaving}>You save ₹{promoDiscount}</Text>}
        </View>
        <TouchableOpacity onPress={removePromo} style={styles.promoRemoveBtn}>
          <Text style={styles.promoRemoveText}>Remove</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.promoBox}>
      <Text style={styles.sectionLabel}>🏷️ PROMO CODE</Text>
      <View style={styles.promoRow}>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Enter promo code"
          placeholderTextColor={Colors.text3}
          autoCapitalize="characters"
          style={styles.promoInput}
        />
        <TouchableOpacity onPress={handleApply} style={styles.promoApplyBtn}>
          <Text style={styles.promoApplyText}>Apply</Text>
        </TouchableOpacity>
      </View>
      {promoError ? <Text style={styles.promoError}>{promoError}</Text> : null}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 8 }}>
        {["WELCOME10", "FREEDEL", "KORAPUT20", "DAILY15", "FIRST50"].map((code) => (
          <TouchableOpacity key={code} onPress={() => applyPromo(code)} style={styles.promoChip}>
            <Text style={styles.promoChipText}>{code}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

export default function CheckoutScreen({ navigation }) {
  const { cartItems, subtotal, delivery, total, promoDiscount, promoData, clearCart } = useCart();
  const { userProfile } = useAuth();
  const [payMethod, setPayMethod] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async () => {
    if (!payMethod) { Alert.alert("Select Payment", "Please choose a payment method."); return; }
    setLoading(true);
    try {
      // Razorpay for UPI payments — temporarily disabled
      // TODO: Re-enable when Razorpay key is configured in .env

      // Save order to Firestore
      const order = await placeOrder({
        items: cartItems,
        subtotal,
        delivery,
        total,
        promoCode: promoData ? promoData.code : null,
        promoDiscount: promoDiscount || 0,
        user: userProfile,
        paymentMethod: payMethod,
        paymentId: null,
      });

      // Notify owner on WhatsApp
      await sendOrderWhatsApp({
        items: cartItems, subtotal, delivery, total,
        user: userProfile,
        paymentMethod: payMethod,
        orderId: order.orderId.slice(-6).toUpperCase(),
      });

      clearCart();
      navigation.replace("OrderSuccess", { order });
    } catch (e) {
      Alert.alert("Error", e.message || "Could not place order. Please try again.");
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={{ padding: Spacing.md, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Checkout</Text>

        {/* Delivery address */}
        <View style={styles.addressCard}>
          <Text style={styles.sectionLabel}>📍 DELIVERING TO</Text>
          <Text style={styles.customerName}>{userProfile?.name}</Text>
          <Text style={styles.customerPhone}>{userProfile?.phone}</Text>
          <Text style={styles.address} numberOfLines={3}>
            {userProfile?.address || "Koraput, Odisha — 764020"}
          </Text>
        </View>

        {/* Order summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.sectionLabel}>📦 ORDER SUMMARY</Text>
          {cartItems.map((item) => (
            <View key={item.id} style={styles.summaryRow}>
              <Text style={styles.summaryItem} numberOfLines={1}>
                {item.emoji} {item.name} ×{item.qty}
              </Text>
              <Text style={styles.summaryPrice}>₹{item.price * item.qty}</Text>
            </View>
          ))}
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>₹{subtotal}</Text>
          </View>
          {promoDiscount > 0 && (
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: Colors.emerald }]}>Promo Discount</Text>
              <Text style={[styles.summaryValue, { color: Colors.emerald }]}>−₹{promoDiscount}</Text>
            </View>
          )}
          {promoData?.type === "delivery" && (
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: Colors.emerald }]}>Free Delivery (Promo)</Text>
              <Text style={[styles.summaryValue, { color: Colors.emerald }]}>−₹40</Text>
            </View>
          )}
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery</Text>
            <Text style={[styles.summaryValue, delivery === 0 && { color: Colors.emerald }]}>
              {delivery === 0 ? "FREE 🎉" : `₹${delivery}`}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>₹{total}</Text>
          </View>
        </View>

        {/* Promo code */}
        <PromoSection />

        {/* Payment method */}
        <Text style={styles.sectionLabel2}>💳 PAYMENT METHOD</Text>
        {PAY_OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt.id}
            onPress={() => setPayMethod(opt.id)}
            style={[styles.payCard, payMethod === opt.id && { borderColor: opt.color, backgroundColor: `${opt.color}11` }]}
          >
            <View style={[styles.payIcon, { backgroundColor: `${opt.color}22` }]}>
              <Text style={{ fontSize: 24 }}>{opt.emoji}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.payLabel, payMethod === opt.id && { color: opt.color }]}>{opt.label}</Text>
              <Text style={styles.paySub}>{opt.sub}</Text>
            </View>
            <View style={[styles.radio, payMethod === opt.id && { borderColor: opt.color }]}>
              {payMethod === opt.id && <View style={[styles.radioDot, { backgroundColor: opt.color }]} />}
            </View>
          </TouchableOpacity>
        ))}

        {payMethod === "cod" && (
          <View style={styles.codNote}>
            <Text style={styles.codNoteText}>
              💵 Keep{" "}
              <Text style={{ color: Colors.emerald, fontWeight: "700" }}>₹{total}</Text>{" "}
              ready. Our delivery partner will collect at your doorstep.
            </Text>
          </View>
        )}
        {(payMethod === "phonepe" || payMethod === "googlepay") && (
          <View style={styles.upiNote}>
            <Text style={styles.upiNoteText}>
              📱 Pay ₹{total} via {payMethod === "phonepe" ? "PhonePe" : "Google Pay"} when our
              delivery partner arrives.
            </Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          onPress={handlePlaceOrder}
          disabled={loading || !payMethod}
          style={[styles.payBtn, (!payMethod || loading) && styles.payBtnDisabled]}
        >
          {loading
            ? <ActivityIndicator color="#0a0a0f" />
            : <Text style={styles.payBtnText}>Place Order · ₹{total}</Text>}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  title: { fontSize: 26, fontWeight: "800", color: Colors.text1, marginBottom: Spacing.md },
  addressCard: { backgroundColor: Colors.card, borderRadius: Radius.md, padding: 16, marginBottom: 14, borderWidth: 1, borderColor: Colors.border, gap: 4 },
  sectionLabel: { fontSize: 10, fontWeight: "700", color: Colors.text3, letterSpacing: 2, marginBottom: 8 },
  customerName: { fontSize: 15, fontWeight: "700", color: Colors.text1 },
  customerPhone: { fontSize: 13, color: Colors.text2 },
  address: { fontSize: 12, color: Colors.text3, lineHeight: 18 },
  summaryCard: { backgroundColor: Colors.card, borderRadius: Radius.md, padding: 16, marginBottom: 14, borderWidth: 1, borderColor: Colors.border, gap: 8 },
  summaryRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  summaryItem: { fontSize: 13, color: Colors.text2, flex: 1 },
  summaryPrice: { fontSize: 13, color: Colors.text2, fontWeight: "600" },
  summaryLabel: { fontSize: 13, color: Colors.text2 },
  summaryValue: { fontSize: 13, color: Colors.text2, fontWeight: "600" },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: 4 },
  totalLabel: { fontSize: 17, fontWeight: "800", color: Colors.text1 },
  totalValue: { fontSize: 17, fontWeight: "800", color: Colors.gold },
  // Promo
  promoBox: { backgroundColor: Colors.card, borderRadius: Radius.md, padding: 16, marginBottom: 14, borderWidth: 1, borderColor: Colors.border },
  promoRow: { flexDirection: "row", gap: 10 },
  promoInput: { flex: 1, backgroundColor: Colors.bg, borderRadius: 10, padding: 12, color: Colors.text1, fontSize: 14, borderWidth: 1, borderColor: Colors.border },
  promoApplyBtn: { backgroundColor: Colors.gold, borderRadius: 10, paddingHorizontal: 18, justifyContent: "center" },
  promoApplyText: { fontWeight: "800", fontSize: 14, color: "#0a0a0f" },
  promoError: { fontSize: 12, color: Colors.red, marginTop: 6 },
  promoChip: { backgroundColor: Colors.bg, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7, marginRight: 8, borderWidth: 1, borderColor: Colors.border },
  promoChipText: { fontSize: 12, fontWeight: "700", color: Colors.gold },
  promoApplied: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: "rgba(16,185,129,0.07)", borderRadius: Radius.md, padding: 14, marginBottom: 14, borderWidth: 1, borderColor: "rgba(16,185,129,0.3)" },
  promoAppliedIcon: { fontSize: 28 },
  promoAppliedCode: { fontWeight: "800", fontSize: 14, color: Colors.emerald },
  promoAppliedLabel: { fontSize: 12, color: Colors.text2, marginTop: 2 },
  promoSaving: { fontSize: 12, color: Colors.emerald, fontWeight: "700", marginTop: 2 },
  promoRemoveBtn: { paddingHorizontal: 10, paddingVertical: 6, backgroundColor: "rgba(255,71,87,0.08)", borderRadius: 8, borderWidth: 1, borderColor: "rgba(255,71,87,0.2)" },
  promoRemoveText: { fontSize: 12, color: Colors.red, fontWeight: "700" },
  // Payment
  sectionLabel2: { fontSize: 10, fontWeight: "700", color: Colors.text3, letterSpacing: 2, marginBottom: 12 },
  payCard: { flexDirection: "row", alignItems: "center", gap: 14, padding: 16, borderRadius: Radius.md, borderWidth: 2, borderColor: Colors.border, backgroundColor: Colors.card, marginBottom: 10 },
  payIcon: { width: 48, height: 48, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  payLabel: { fontWeight: "700", fontSize: 15, color: Colors.text1 },
  paySub: { fontSize: 12, color: Colors.text3, marginTop: 2 },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: "rgba(255,255,255,0.2)", alignItems: "center", justifyContent: "center" },
  radioDot: { width: 11, height: 11, borderRadius: 6 },
  codNote: { backgroundColor: "rgba(16,185,129,0.07)", borderRadius: 12, padding: 14, borderWidth: 1, borderColor: "rgba(16,185,129,0.2)", marginBottom: 10 },
  codNoteText: { fontSize: 13, color: Colors.text2, lineHeight: 20 },
  upiNote: { backgroundColor: "rgba(26,115,232,0.07)", borderRadius: 12, padding: 14, borderWidth: 1, borderColor: "rgba(26,115,232,0.2)", marginBottom: 10 },
  upiNoteText: { fontSize: 13, color: Colors.text2, lineHeight: 20 },
  footer: { padding: 16, borderTopWidth: 1, borderTopColor: Colors.border, backgroundColor: Colors.surface },
  payBtn: { backgroundColor: Colors.gold, borderRadius: Radius.md, paddingVertical: 16, alignItems: "center", shadowColor: Colors.gold, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 16, elevation: 8 },
  payBtnDisabled: { backgroundColor: "rgba(255,255,255,0.07)", shadowOpacity: 0 },
  payBtnText: { fontWeight: "800", fontSize: 16, color: "#0a0a0f" },
});
