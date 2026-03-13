// src/screens/OrdersScreen.js
import React, { useEffect, useState } from "react";
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator,
} from "react-native";
import { useAuth } from "../context/AuthContext";
import { subscribeUserOrders, ORDER_STATUSES } from "../utils/orders";
import { openWhatsAppSupport } from "../utils/whatsapp";
import { Colors, Radius, Spacing } from "../config/theme";
import { format } from "date-fns";

function OrderCard({ order, onTrack }) {
  const status = ORDER_STATUSES.find((s) => s.key === order.status) || ORDER_STATUSES[0];
  const date = order.createdAt?.toDate
    ? format(order.createdAt.toDate(), "dd MMM yyyy, hh:mm a")
    : "Just now";
  const isActive = !["delivered", "cancelled"].includes(order.status);

  return (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <View>
          <Text style={styles.orderId}>Order #{order.id.slice(-6).toUpperCase()}</Text>
          <Text style={styles.orderDate}>{date}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: `${status.color}22`, borderColor: `${status.color}55` }]}>
          <Text style={{ fontSize: 12 }}>{status.emoji}</Text>
          <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
        </View>
      </View>

      <View style={styles.orderItems}>
        {order.items.slice(0, 3).map((item) => (
          <Text key={item.id} style={styles.orderItem}>
            {item.emoji} {item.name} ×{item.qty}
          </Text>
        ))}
        {order.items.length > 3 && (
          <Text style={styles.moreItems}>+{order.items.length - 3} more items</Text>
        )}
      </View>

      {order.promoDiscount > 0 && (
        <Text style={styles.promoSaved}>🏷️ Saved ₹{order.promoDiscount} with promo</Text>
      )}

      <View style={styles.orderFooter}>
        <Text style={styles.orderTotal}>₹{order.total}</Text>
        <View style={styles.actionBtns}>
          {isActive && (
            <TouchableOpacity onPress={() => onTrack(order.id)} style={styles.trackBtn}>
              <Text style={styles.trackBtnText}>🛵 Track</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            onPress={() => openWhatsAppSupport(order.id.slice(-6).toUpperCase())}
            style={styles.helpBtn}
          >
            <Text style={styles.helpBtnText}>💬 Help</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export default function OrdersScreen({ navigation }) {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    const unsub = subscribeUserOrders(user.uid, (data) => {
      setOrders(data);
      setLoading(false);
    });
    return unsub;
  }, [user]);

  if (loading) return <View style={styles.center}><ActivityIndicator color={Colors.gold} size="large" /></View>;

  if (!user) return (
    <View style={styles.center}>
      <Text style={{ fontSize: 48 }}>🔐</Text>
      <Text style={styles.emptyText}>Sign in to view your orders</Text>
    </View>
  );

  if (orders.length === 0) return (
    <View style={styles.center}>
      <Text style={{ fontSize: 64 }}>📦</Text>
      <Text style={styles.emptyText}>No orders yet</Text>
      <Text style={styles.emptySubtext}>Your orders will appear here once you place one.</Text>
    </View>
  );

  const active = orders.filter((o) => !["delivered", "cancelled"].includes(o.status));

  return (
    <View style={styles.container}>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: Spacing.md }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <OrderCard
            order={item}
            onTrack={(id) => navigation.navigate("OrderTracking", { orderId: id })}
          />
        )}
        ListHeaderComponent={
          <>
            <Text style={styles.title}>My Orders</Text>
            {active.length > 0 && (
              <View style={styles.activeBanner}>
                <Text style={styles.activeBannerText}>
                  🛵 {active.length} active order{active.length > 1 ? "s" : ""} in progress
                </Text>
              </View>
            )}
          </>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  center: { flex: 1, backgroundColor: Colors.bg, alignItems: "center", justifyContent: "center", gap: 12, padding: 32 },
  title: { fontSize: 24, fontWeight: "800", color: Colors.text1, marginBottom: 12 },
  activeBanner: { backgroundColor: "rgba(245,200,66,0.08)", borderWidth: 1, borderColor: "rgba(245,200,66,0.25)", borderRadius: Radius.md, padding: 12, marginBottom: 14 },
  activeBannerText: { fontSize: 13, fontWeight: "700", color: Colors.gold },
  emptyText: { fontSize: 18, color: Colors.text2, fontWeight: "700", textAlign: "center" },
  emptySubtext: { fontSize: 13, color: Colors.text3, textAlign: "center" },
  orderCard: { backgroundColor: Colors.card, borderRadius: Radius.lg, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: Colors.border, gap: 12 },
  orderHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  orderId: { fontSize: 15, fontWeight: "800", color: Colors.text1 },
  orderDate: { fontSize: 11, color: Colors.text3, marginTop: 3 },
  statusBadge: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, borderWidth: 1 },
  statusText: { fontSize: 11, fontWeight: "700" },
  orderItems: { gap: 4 },
  orderItem: { fontSize: 13, color: Colors.text2 },
  moreItems: { fontSize: 12, color: Colors.text3, fontStyle: "italic" },
  promoSaved: { fontSize: 12, color: Colors.emerald, fontWeight: "600" },
  orderFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderTopWidth: 1, borderTopColor: Colors.border, paddingTop: 10 },
  orderTotal: { fontSize: 18, fontWeight: "800", color: Colors.gold },
  actionBtns: { flexDirection: "row", gap: 8 },
  trackBtn: { backgroundColor: "rgba(245,200,66,0.1)", borderWidth: 1, borderColor: "rgba(245,200,66,0.4)", borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8 },
  trackBtnText: { fontSize: 13, fontWeight: "700", color: Colors.gold },
  helpBtn: { backgroundColor: "#0d1f14", borderWidth: 1, borderColor: `${Colors.whatsapp}40`, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8 },
  helpBtnText: { fontSize: 13, fontWeight: "700", color: Colors.whatsapp },
});
