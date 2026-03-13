// src/screens/CartScreen.js
import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, Alert } from "react-native";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { Colors, Radius, Spacing } from "../config/theme";

function CartItem({ item }) {
  const { addToCart, removeFromCart } = useCart();
  const [imgErr, setImgErr] = React.useState(false);

  return (
    <View style={styles.item}>
      <View style={styles.itemImg}>
        {!imgErr
          ? <Image source={{ uri: item.img }} style={{ width: "100%", height: "100%" }} onError={() => setImgErr(true)} resizeMode="cover" />
          : <Text style={{ fontSize: 30, textAlign: "center", paddingTop: 8 }}>{item.emoji}</Text>}
      </View>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
        <Text style={styles.itemUnit}>{item.unit}</Text>
        <Text style={styles.itemPrice}>₹{item.price * item.qty}</Text>
      </View>
      <View style={styles.qtyControl}>
        <TouchableOpacity onPress={() => removeFromCart(item)} style={styles.qtyBtn}>
          <Text style={styles.qtyBtnText}>−</Text>
        </TouchableOpacity>
        <Text style={styles.qtyNum}>{item.qty}</Text>
        <TouchableOpacity onPress={() => addToCart(item)} style={styles.qtyBtn}>
          <Text style={[styles.qtyBtnText, { color: Colors.gold }]}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function CartScreen({ navigation }) {
  const { cartItems, cartCount, subtotal, delivery, total, clearCart } = useCart();
  const { user } = useAuth();

  if (cartItems.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={{ fontSize: 72 }}>🛍️</Text>
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.browseBtn}>
          <Text style={styles.browseBtnText}>Browse Products</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleCheckout = () => {
    if (!user) {
      Alert.alert(
        "Sign In Required",
        "Please sign in to place your order.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Sign In", onPress: () => navigation.navigate("Auth") },
        ]
      );
      return;
    }
    navigation.navigate("Checkout");
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CartItem item={item} />}
        contentContainerStyle={{ padding: Spacing.md }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.headerRow}>
            <Text style={styles.title}>Your Cart <Text style={styles.count}>({cartCount} items)</Text></Text>
            <TouchableOpacity onPress={() => Alert.alert("Clear Cart", "Remove all items?", [
              { text: "Cancel", style: "cancel" },
              { text: "Clear", style: "destructive", onPress: clearCart },
            ])}>
              <Text style={styles.clearText}>Clear All</Text>
            </TouchableOpacity>
          </View>
        }
        ListFooterComponent={
          <View style={styles.billCard}>
            <Text style={styles.billTitle}>Bill Summary</Text>
            <View style={styles.billRow}>
              <Text style={styles.billLabel}>Item Total</Text>
              <Text style={styles.billValue}>₹{subtotal}</Text>
            </View>
            <View style={styles.billRow}>
              <Text style={styles.billLabel}>Delivery Fee</Text>
              <Text style={[styles.billValue, delivery === 0 && { color: Colors.emerald }]}>
                {delivery === 0 ? "FREE 🎉" : `₹${delivery}`}
              </Text>
            </View>
            {delivery > 0 && (
              <Text style={styles.freeDeliveryHint}>Add ₹{299 - subtotal} more for FREE delivery</Text>
            )}
            <View style={[styles.billRow, styles.billTotal]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>₹{total}</Text>
            </View>
          </View>
        }
      />
      <View style={styles.footer}>
        <TouchableOpacity onPress={handleCheckout} style={styles.checkoutBtn}>
          <Text style={styles.checkoutText}>Proceed to Checkout · ₹{total}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  emptyContainer: { flex: 1, backgroundColor: Colors.bg, alignItems: "center", justifyContent: "center", gap: 16 },
  emptyTitle: { fontSize: 20, fontWeight: "700", color: Colors.text2 },
  browseBtn: { backgroundColor: Colors.gold, borderRadius: Radius.md, paddingHorizontal: 28, paddingVertical: 13 },
  browseBtnText: { fontWeight: "800", fontSize: 15, color: "#0a0a0f" },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  title: { fontSize: 22, fontWeight: "800", color: Colors.text1 },
  count: { fontSize: 14, fontWeight: "400", color: Colors.text3 },
  clearText: { color: Colors.red, fontSize: 13, fontWeight: "600" },
  item: { flexDirection: "row", gap: 14, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: Colors.border },
  itemImg: { width: 60, height: 60, borderRadius: 12, overflow: "hidden", backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.border },
  itemInfo: { flex: 1, gap: 3 },
  itemName: { fontSize: 14, fontWeight: "600", color: Colors.text1 },
  itemUnit: { fontSize: 11, color: Colors.text3 },
  itemPrice: { fontSize: 15, fontWeight: "800", color: Colors.gold },
  qtyControl: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: Colors.card, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8, alignSelf: "center", borderWidth: 1, borderColor: Colors.border },
  qtyBtn: {},
  qtyBtnText: { fontSize: 20, fontWeight: "800", color: Colors.text2, lineHeight: 22 },
  qtyNum: { fontWeight: "800", fontSize: 14, color: Colors.text1, minWidth: 18, textAlign: "center" },
  billCard: { backgroundColor: Colors.card, borderRadius: 16, padding: 18, marginTop: 20, borderWidth: 1, borderColor: Colors.border, marginBottom: Spacing.xl },
  billTitle: { fontSize: 16, fontWeight: "700", color: Colors.text1, marginBottom: 14 },
  billRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  billLabel: { fontSize: 13, color: Colors.text2 },
  billValue: { fontSize: 13, color: Colors.text2, fontWeight: "600" },
  freeDeliveryHint: { fontSize: 11, color: Colors.text3, marginBottom: 10 },
  billTotal: { borderTopWidth: 1, borderTopColor: Colors.border, paddingTop: 12, marginTop: 4 },
  totalLabel: { fontSize: 17, fontWeight: "800", color: Colors.text1 },
  totalValue: { fontSize: 17, fontWeight: "800", color: Colors.gold },
  footer: { padding: 16, borderTopWidth: 1, borderTopColor: Colors.border, backgroundColor: Colors.surface },
  checkoutBtn: {
    backgroundColor: Colors.gold, borderRadius: Radius.md, paddingVertical: 16, alignItems: "center",
    shadowColor: Colors.gold, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 16, elevation: 8,
  },
  checkoutText: { fontWeight: "800", fontSize: 16, color: "#0a0a0f" },
});
