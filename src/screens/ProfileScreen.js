// src/screens/ProfileScreen.js
import React, { useState } from "react";
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  Alert, TextInput, Modal,
} from "react-native";
import { useAuth } from "../context/AuthContext";
import { openWhatsAppSupport } from "../utils/whatsapp";
import { Colors, Radius, Spacing } from "../config/theme";

export default function ProfileScreen({ navigation }) {
  const { userProfile, logOut, isAdmin, updateUserProfile } = useAuth();
  const [addrModal, setAddrModal] = useState(false);
  const [newAddr, setNewAddr]     = useState("");
  const [saving, setSaving]       = useState(false);

  // Saved addresses — stored as array in Firestore
  const savedAddresses = userProfile?.savedAddresses || [];
  const activeAddress  = userProfile?.address || "";

  const handleLogout = () => {
    Alert.alert("Sign Out", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      { text: "Sign Out", style: "destructive", onPress: logOut },
    ]);
  };

  const handleAddAddress = async () => {
    if (!newAddr.trim()) return;
    setSaving(true);
    const updated = [...savedAddresses.filter((a) => a !== newAddr.trim()), newAddr.trim()];
    await updateUserProfile({ savedAddresses: updated, address: newAddr.trim() });
    setNewAddr("");
    setAddrModal(false);
    setSaving(false);
  };

  const handleSelectAddress = async (addr) => {
    await updateUserProfile({ address: addr });
  };

  const handleDeleteAddress = (addr) => {
    Alert.alert("Remove Address", "Remove this address?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove", style: "destructive",
        onPress: async () => {
          const updated = savedAddresses.filter((a) => a !== addr);
          const newActive = activeAddress === addr ? (updated[0] || "") : activeAddress;
          await updateUserProfile({ savedAddresses: updated, address: newActive });
        },
      },
    ]);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ padding: Spacing.lg, paddingBottom: 60 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Avatar */}
      <View style={styles.avatarSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarLetter}>{userProfile?.name?.charAt(0)?.toUpperCase() || "?"}</Text>
        </View>
        <Text style={styles.name}>{userProfile?.name || "Guest"}</Text>
        <Text style={styles.email}>{userProfile?.email}</Text>
        {isAdmin && (
          <View style={styles.adminBadge}>
            <Text style={styles.adminBadgeText}>🛡️ Admin</Text>
          </View>
        )}
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        {[
          ["📦", userProfile?.ordersCount || 0, "Orders"],
          ["⭐", "4.9", "Rating"],
          ["⚡", "10 min", "Delivery"],
        ].map(([ic, val, label]) => (
          <View key={label} style={styles.statBox}>
            <Text style={{ fontSize: 22 }}>{ic}</Text>
            <Text style={styles.statVal}>{val}</Text>
            <Text style={styles.statLabel}>{label}</Text>
          </View>
        ))}
      </View>

      {/* Delivery Addresses */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>📍 Delivery Addresses</Text>
          <TouchableOpacity onPress={() => setAddrModal(true)} style={styles.addAddrBtn}>
            <Text style={styles.addAddrBtnText}>+ Add New</Text>
          </TouchableOpacity>
        </View>

        {savedAddresses.length === 0 ? (
          <TouchableOpacity onPress={() => setAddrModal(true)} style={styles.emptyAddrBox}>
            <Text style={styles.emptyAddrText}>No saved addresses · Tap to add one</Text>
          </TouchableOpacity>
        ) : (
          savedAddresses.map((addr, idx) => {
            const isSelected = addr === activeAddress;
            return (
              <View key={idx} style={[styles.addrCard, isSelected && styles.addrCardActive]}>
                <TouchableOpacity style={styles.addrMain} onPress={() => handleSelectAddress(addr)}>
                  <View style={[styles.addrRadio, isSelected && styles.addrRadioActive]}>
                    {isSelected && <View style={styles.addrRadioDot} />}
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.addrText, isSelected && { color: Colors.text1 }]} numberOfLines={2}>
                      {addr}
                    </Text>
                    {isSelected && <Text style={styles.addrActivePill}>✓ Delivering here</Text>}
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDeleteAddress(addr)} style={styles.addrDeleteBtn}>
                  <Text style={styles.addrDeleteText}>✕</Text>
                </TouchableOpacity>
              </View>
            );
          })
        )}
      </View>

      {/* Account Info */}
      <View style={styles.menu}>
        {[
          { icon: "📦", label: "My Orders",      onPress: () => navigation.navigate("Orders") },
          { icon: "📞", label: "Phone Number",   value: userProfile?.phone || "Not set" },
          { icon: "📧", label: "Email",          value: userProfile?.email || "Not set" },
          { icon: "💬", label: "WhatsApp Support", onPress: () => openWhatsAppSupport(), isGreen: true },
          ...(isAdmin ? [{ icon: "🛡️", label: "Admin Panel", onPress: () => navigation.navigate("Admin"), isGold: true }] : []),
        ].map((item, idx, arr) => (
          <TouchableOpacity
            key={idx}
            onPress={item.onPress || undefined}
            activeOpacity={item.onPress ? 0.7 : 1}
            style={[styles.menuItem, idx < arr.length - 1 && styles.menuItemBorder]}
          >
            <View style={styles.menuLeft}>
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={[
                styles.menuLabel,
                item.isGreen && { color: Colors.whatsapp },
                item.isGold  && { color: Colors.gold },
              ]}>
                {item.label}
              </Text>
            </View>
            <View style={styles.menuRight}>
              {item.value  && <Text style={styles.menuValue} numberOfLines={1}>{item.value}</Text>}
              {item.onPress && <Text style={styles.chevron}>›</Text>}
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Promo hint */}
      <View style={styles.promoHint}>
        <Text style={styles.promoHintTitle}>🏷️ Available Promo Codes</Text>
        {[
          ["WELCOME10", "10% off your order"],
          ["KORAPUT20", "20% off for locals"],
          ["FREEDEL",   "Free delivery"],
          ["DAILY15",   "₹15 flat off"],
          ["FIRST50",   "₹50 off first order"],
        ].map(([code, desc]) => (
          <View key={code} style={styles.promoRow}>
            <Text style={styles.promoCode}>{code}</Text>
            <Text style={styles.promoDesc}>{desc}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>DailyNeeds v2.0 · Made with ❤️ for Koraput</Text>

      {/* Add Address Modal */}
      <Modal visible={addrModal} transparent animationType="slide" onRequestClose={() => setAddrModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Add Delivery Address</Text>
            <TextInput
              value={newAddr}
              onChangeText={setNewAddr}
              placeholder="e.g. 12 Main Road, Koraput, Odisha 764020"
              placeholderTextColor={Colors.text3}
              multiline
              numberOfLines={3}
              style={styles.modalInput}
            />
            <View style={styles.modalBtns}>
              <TouchableOpacity onPress={() => setAddrModal(false)} style={styles.modalCancelBtn}>
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleAddAddress} disabled={saving} style={styles.modalSaveBtn}>
                <Text style={styles.modalSaveText}>{saving ? "Saving…" : "Save Address"}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  avatarSection: { alignItems: "center", marginBottom: Spacing.lg, gap: 8 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.gold, alignItems: "center", justifyContent: "center", shadowColor: Colors.gold, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 16, elevation: 10 },
  avatarLetter: { fontSize: 34, fontWeight: "800", color: "#0a0a0f" },
  name: { fontSize: 24, fontWeight: "800", color: Colors.text1 },
  email: { fontSize: 13, color: Colors.text2 },
  adminBadge: { backgroundColor: "rgba(245,200,66,0.1)", borderWidth: 1, borderColor: `${Colors.gold}40`, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 5 },
  adminBadgeText: { fontSize: 12, color: Colors.gold, fontWeight: "700" },
  statsRow: { flexDirection: "row", gap: 12, marginBottom: Spacing.lg },
  statBox: { flex: 1, backgroundColor: Colors.card, borderRadius: Radius.md, padding: 14, alignItems: "center", gap: 4, borderWidth: 1, borderColor: Colors.border },
  statVal: { fontSize: 18, fontWeight: "800", color: Colors.text1 },
  statLabel: { fontSize: 11, color: Colors.text3 },
  section: { marginBottom: Spacing.lg },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  sectionTitle: { fontSize: 15, fontWeight: "800", color: Colors.text1 },
  addAddrBtn: { backgroundColor: "rgba(245,200,66,0.1)", borderWidth: 1, borderColor: "rgba(245,200,66,0.3)", borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  addAddrBtnText: { fontSize: 12, fontWeight: "700", color: Colors.gold },
  emptyAddrBox: { backgroundColor: Colors.card, borderRadius: Radius.md, padding: 16, borderWidth: 1, borderColor: Colors.border, borderStyle: "dashed", alignItems: "center" },
  emptyAddrText: { fontSize: 13, color: Colors.text3 },
  addrCard: { backgroundColor: Colors.card, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, marginBottom: 10, flexDirection: "row", alignItems: "center", overflow: "hidden" },
  addrCardActive: { borderColor: Colors.gold, backgroundColor: "rgba(245,200,66,0.05)" },
  addrMain: { flex: 1, flexDirection: "row", alignItems: "center", padding: 14, gap: 12 },
  addrRadio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: Colors.border, alignItems: "center", justifyContent: "center" },
  addrRadioActive: { borderColor: Colors.gold },
  addrRadioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.gold },
  addrText: { fontSize: 13, color: Colors.text2, lineHeight: 18 },
  addrActivePill: { fontSize: 11, color: Colors.gold, fontWeight: "700", marginTop: 4 },
  addrDeleteBtn: { paddingHorizontal: 14, paddingVertical: 14, borderLeftWidth: 1, borderLeftColor: Colors.border },
  addrDeleteText: { fontSize: 14, color: Colors.red },
  menu: { backgroundColor: Colors.card, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.border, marginBottom: Spacing.lg, overflow: "hidden" },
  menuItem: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 15, paddingHorizontal: 18 },
  menuItemBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  menuLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  menuIcon: { fontSize: 20, width: 28, textAlign: "center" },
  menuLabel: { fontSize: 14, fontWeight: "600", color: Colors.text1 },
  menuRight: { flexDirection: "row", alignItems: "center", gap: 8 },
  menuValue: { fontSize: 12, color: Colors.text3, maxWidth: 140, textAlign: "right" },
  chevron: { fontSize: 22, color: Colors.text3, lineHeight: 24 },
  promoHint: { backgroundColor: Colors.card, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.border, padding: 16, marginBottom: Spacing.lg, gap: 10 },
  promoHintTitle: { fontSize: 14, fontWeight: "800", color: Colors.text1, marginBottom: 4 },
  promoRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  promoCode: { backgroundColor: "rgba(245,200,66,0.1)", borderWidth: 1, borderColor: "rgba(245,200,66,0.3)", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, fontSize: 12, fontWeight: "800", color: Colors.gold, minWidth: 90, textAlign: "center" },
  promoDesc: { fontSize: 12, color: Colors.text2 },
  logoutBtn: { backgroundColor: "rgba(255,71,87,0.08)", borderWidth: 1, borderColor: "rgba(255,71,87,0.25)", borderRadius: Radius.md, paddingVertical: 15, alignItems: "center", marginBottom: Spacing.md },
  logoutText: { fontWeight: "700", fontSize: 15, color: Colors.red },
  footer: { textAlign: "center", fontSize: 11, color: Colors.text3 },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.6)", justifyContent: "flex-end" },
  modalCard: { backgroundColor: Colors.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, gap: 16, borderTopWidth: 1, borderTopColor: Colors.border },
  modalTitle: { fontSize: 18, fontWeight: "800", color: Colors.text1 },
  modalInput: { backgroundColor: Colors.card, borderRadius: Radius.md, padding: 14, color: Colors.text1, fontSize: 14, borderWidth: 1, borderColor: Colors.border, minHeight: 80, textAlignVertical: "top" },
  modalBtns: { flexDirection: "row", gap: 12 },
  modalCancelBtn: { flex: 1, backgroundColor: Colors.card, borderRadius: Radius.md, paddingVertical: 14, alignItems: "center", borderWidth: 1, borderColor: Colors.border },
  modalCancelText: { fontWeight: "700", fontSize: 15, color: Colors.text2 },
  modalSaveBtn: { flex: 2, backgroundColor: Colors.gold, borderRadius: Radius.md, paddingVertical: 14, alignItems: "center" },
  modalSaveText: { fontWeight: "800", fontSize: 15, color: "#0a0a0f" },
});
