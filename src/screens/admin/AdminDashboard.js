// src/screens/admin/AdminDashboard.js
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, Alert } from "react-native";
import { subscribeAllOrders, updateOrderStatus, ORDER_STATUSES } from "../../utils/orders";
import { Colors, Radius, Spacing } from "../../config/theme";
import { format } from "date-fns";

function OrderRow({ order, onStatusChange }) {
  const status = ORDER_STATUSES.find((s) => s.key === order.status) || ORDER_STATUSES[0];
  const date = order.createdAt?.toDate ? format(order.createdAt.toDate(), "dd MMM, hh:mm a") : "Just now";

  const changeStatus = () => {
    Alert.alert(
      `Update Order #${order.id.slice(-6).toUpperCase()}`,
      "Select new status:",
      [
        ...ORDER_STATUSES.map((s) => ({
          text: `${s.emoji} ${s.label}`,
          onPress: () => onStatusChange(order.id, s.key),
        })),
        { text: "Cancel", style: "cancel" },
      ]
    );
  };

  return (
    <View style={styles.orderCard}>
      <View style={styles.orderTop}>
        <View>
          <Text style={styles.orderId}>#{order.id.slice(-6).toUpperCase()}</Text>
          <Text style={styles.orderDate}>{date}</Text>
        </View>
        <TouchableOpacity onPress={changeStatus}
          style={[styles.statusChip, { backgroundColor: `${status.color}22`, borderColor: `${status.color}55` }]}>
          <Text style={{ fontSize: 13 }}>{status.emoji}</Text>
          <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.customerRow}>
        <Text style={styles.customerName}>👤 {order.customer?.name}</Text>
        <Text style={styles.customerPhone}>📞 {order.customer?.phone}</Text>
      </View>

      <Text style={styles.address} numberOfLines={1}>📍 {order.customer?.address || "N/A"}</Text>

      <View style={styles.itemsList}>
        {order.items.map((item) => (
          <Text key={item.id} style={styles.itemText}>{item.emoji} {item.name} ×{item.qty} — ₹{item.price * item.qty}</Text>
        ))}
      </View>

      <View style={styles.orderFooter}>
        <View>
          <Text style={styles.payMethod}>
            {order.paymentMethod === "cod" ? "💵 COD" : order.paymentMethod === "phonepe" ? "💜 PhonePe" : "🔵 GPay"}
          </Text>
          {order.paymentId && <Text style={styles.payId}>ID: {order.paymentId.slice(-8)}</Text>}
        </View>
        <Text style={styles.total}>₹{order.total}</Text>
      </View>

      <TouchableOpacity onPress={changeStatus} style={styles.updateBtn}>
        <Text style={styles.updateBtnText}>Update Status →</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const unsub = subscribeAllOrders((data) => {
      setOrders(data);
      setLoading(false);
    });
    return unsub;
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
    } catch (e) {
      Alert.alert("Error", "Could not update status.");
    }
  };

  const filtered = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    active: orders.filter((o) => ["confirmed", "preparing", "out_for_delivery"].includes(o.status)).length,
    revenue: orders.filter((o) => o.status !== "cancelled").reduce((s, o) => s + (o.total || 0), 0),
  };

  if (loading) return <View style={styles.center}><ActivityIndicator color={Colors.gold} size="large" /></View>;

  return (
    <View style={styles.container}>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: Spacing.md, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <OrderRow order={item} onStatusChange={handleStatusChange} />}
        ListHeaderComponent={
          <>
            <Text style={styles.title}>Admin Panel 🛡️</Text>

            {/* Stats */}
            <View style={styles.statsGrid}>
              {[
                ["📦", "Total", stats.total, Colors.text1],
                ["⏳", "Pending", stats.pending, Colors.gold],
                ["🛵", "Active", stats.active, "#8b5cf6"],
                ["💰", `₹${stats.revenue}`, "Revenue", Colors.emerald],
              ].map(([ic, val, label, color]) => (
                <View key={label} style={styles.statCard}>
                  <Text style={{ fontSize: 20 }}>{ic}</Text>
                  <Text style={[styles.statVal, { color }]}>{val}</Text>
                  <Text style={styles.statLabel}>{label}</Text>
                </View>
              ))}
            </View>

            {/* Filter chips */}
            <View style={styles.filterRow}>
              {[{ key: "all", label: "All" }, ...ORDER_STATUSES.map((s) => ({ key: s.key, label: s.emoji + " " + s.label }))].map((f) => (
                <TouchableOpacity key={f.key} onPress={() => setFilter(f.key)}
                  style={[styles.filterChip, filter === f.key && styles.filterChipActive]}>
                  <Text style={[styles.filterChipText, filter === f.key && { color: "#0a0a0f" }]}>{f.label}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.sectionTitle}>{filtered.length} order{filtered.length !== 1 ? "s" : ""}</Text>
          </>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={{ fontSize: 48 }}>📭</Text>
            <Text style={styles.emptyText}>No orders here</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  center: { flex: 1, backgroundColor: Colors.bg, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 26, fontWeight: "800", color: Colors.text1, marginBottom: 16 },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 16 },
  statCard: { flex: 1, minWidth: "45%", backgroundColor: Colors.card, borderRadius: Radius.md, padding: 14, alignItems: "center", gap: 4, borderWidth: 1, borderColor: Colors.border },
  statVal: { fontSize: 20, fontWeight: "800" },
  statLabel: { fontSize: 11, color: Colors.text3 },
  filterRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 16 },
  filterChip: { backgroundColor: Colors.card, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7, borderWidth: 1, borderColor: Colors.border },
  filterChipActive: { backgroundColor: Colors.gold, borderColor: Colors.gold },
  filterChipText: { fontSize: 12, fontWeight: "600", color: Colors.text2 },
  sectionTitle: { fontSize: 14, color: Colors.text3, marginBottom: 8 },
  orderCard: { backgroundColor: Colors.card, borderRadius: Radius.lg, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: Colors.border, gap: 10 },
  orderTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  orderId: { fontSize: 16, fontWeight: "800", color: Colors.text1 },
  orderDate: { fontSize: 11, color: Colors.text3, marginTop: 2 },
  statusChip: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, borderWidth: 1 },
  statusText: { fontSize: 11, fontWeight: "700" },
  customerRow: { flexDirection: "row", justifyContent: "space-between" },
  customerName: { fontSize: 13, fontWeight: "600", color: Colors.text1 },
  customerPhone: { fontSize: 13, color: Colors.text2 },
  address: { fontSize: 12, color: Colors.text3 },
  itemsList: { backgroundColor: Colors.bg, borderRadius: 10, padding: 10, gap: 4 },
  itemText: { fontSize: 12, color: Colors.text2 },
  orderFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  payMethod: { fontSize: 13, fontWeight: "700", color: Colors.text1 },
  payId: { fontSize: 10, color: Colors.text3 },
  total: { fontSize: 20, fontWeight: "800", color: Colors.gold },
  updateBtn: { backgroundColor: `${Colors.gold}11`, borderWidth: 1, borderColor: `${Colors.gold}44`, borderRadius: 10, padding: 11, alignItems: "center" },
  updateBtnText: { fontSize: 13, fontWeight: "700", color: Colors.gold },
  empty: { alignItems: "center", paddingVertical: 60, gap: 12 },
  emptyText: { fontSize: 16, color: Colors.text2, fontWeight: "600" },
});
