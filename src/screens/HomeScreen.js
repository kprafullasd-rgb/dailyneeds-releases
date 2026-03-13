// src/screens/HomeScreen.js
import React, { useState, useCallback } from "react";
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList,
  ScrollView, Image, Dimensions, StatusBar,
} from "react-native";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { products, categories } from "../data/products";
import { Colors, Radius, Spacing } from "../config/theme";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2;

const banners = [
  { id: 1, title: "Farm-Fresh Greens", sub: "Straight from Odisha's fields", emoji: "🥗", bg: ["#0f2027", "#2c5364"] },
  { id: 2, title: "Dairy Delight", sub: "Cold-chain preserved freshness", emoji: "🥛", bg: ["#1a1a2e", "#0f3460"] },
  { id: 3, title: "Weekend Deals", sub: "Up to 30% off this weekend", emoji: "🍿", bg: ["#200122", "#6f0000"] },
];

function ProductCard({ product }) {
  const { cart, addToCart, removeFromCart } = useCart();
  const qty = cart[product.id] || 0;
  const disc = product.mrp > product.price ? Math.round(((product.mrp - product.price) / product.mrp) * 100) : 0;
  const [imgErr, setImgErr] = useState(false);

  return (
    <View style={[styles.card, { width: CARD_WIDTH }]}>
      <View style={styles.cardImg}>
        {!imgErr ? (
          <Image source={{ uri: product.img }} style={styles.img} onError={() => setImgErr(true)} resizeMode="cover" />
        ) : (
          <Text style={styles.fallbackEmoji}>{product.emoji}</Text>
        )}
        {product.tag && <View style={styles.tagBadge}><Text style={styles.tagText}>{product.tag}</Text></View>}
        {disc > 0 && <View style={styles.discBadge}><Text style={styles.discText}>{disc}% OFF</Text></View>}
      </View>
      <View style={styles.cardBody}>
        <Text style={styles.productName} numberOfLines={2}>{product.name}</Text>
        <Text style={styles.productUnit}>{product.unit}</Text>
        <View style={styles.starsRow}>
          <Text style={styles.star}>{"★".repeat(Math.floor(product.rating))}</Text>
          <Text style={styles.ratingNum}>{product.rating}</Text>
        </View>
        <View style={styles.priceRow}>
          <View>
            <Text style={styles.price}>₹{product.price}</Text>
            {disc > 0 && <Text style={styles.mrp}>₹{product.mrp}</Text>}
          </View>
          {qty === 0 ? (
            <TouchableOpacity onPress={() => addToCart(product)} style={styles.addBtn}>
              <Text style={styles.addBtnText}>+ ADD</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.qtyControl}>
              <TouchableOpacity onPress={() => removeFromCart(product)} style={styles.qtyBtn}>
                <Text style={styles.qtyBtnText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.qtyNum}>{qty}</Text>
              <TouchableOpacity onPress={() => addToCart(product)} style={styles.qtyBtn}>
                <Text style={styles.qtyBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

export default function HomeScreen({ navigation }) {
  const { cartCount, total } = useCart();
  const { userProfile } = useAuth();
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState("All");
  const [bannerIdx, setBannerIdx] = useState(0);

  const filtered = products.filter((p) => {
    const ms = p.name.toLowerCase().includes(search.toLowerCase()) || p.cat.toLowerCase().includes(search.toLowerCase());
    const mc = activeCat === "All" || p.cat === activeCat;
    return ms && mc;
  });

  const renderProduct = useCallback(({ item }) => <ProductCard product={item} />, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bg} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.brandRow}>
            <View style={styles.logoBox}><Text style={{ fontSize: 20 }}>🛒</Text></View>
            <View>
              <Text style={styles.brand}>Daily<Text style={{ color: Colors.gold }}>Needs</Text></Text>
              <Text style={styles.deliveryTag}>⚡ 10 min delivery</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate("Profile")} style={styles.avatarBtn}>
            <Text style={styles.avatarText}>{userProfile?.name?.charAt(0)?.toUpperCase() || "?"}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.locationRow}>
          <Text style={styles.locationText}>📍 <Text style={styles.locationAddr} numberOfLines={1}>
            {userProfile?.address?.split(",")[0] || "Koraput, Odisha — 764020"}
          </Text></Text>
        </View>

        <View style={styles.searchRow}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            value={search} onChangeText={setSearch}
            placeholder="Search groceries, snacks…"
            placeholderTextColor={Colors.text3}
            style={styles.searchInput}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch("")}>
              <Text style={{ color: Colors.text3, fontSize: 16, paddingRight: 10 }}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            {/* Banner */}
            <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}
              onMomentumScrollEnd={(e) => setBannerIdx(Math.round(e.nativeEvent.contentOffset.x / (width - 32)))}>
              {banners.map((b) => (
                <View key={b.id} style={[styles.banner, { width: width - 32 }]}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.bannerLabel}>✦ Featured</Text>
                    <Text style={styles.bannerTitle}>{b.title}</Text>
                    <Text style={styles.bannerSub}>{b.sub}</Text>
                    <TouchableOpacity style={styles.bannerBtn}><Text style={styles.bannerBtnText}>Shop Now →</Text></TouchableOpacity>
                  </View>
                  <Text style={styles.bannerEmoji}>{b.emoji}</Text>
                </View>
              ))}
            </ScrollView>
            <View style={styles.dots}>
              {banners.map((_, i) => <View key={i} style={[styles.dot, bannerIdx === i && styles.dotActive]} />)}
            </View>

            {/* Trust badges */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: Spacing.lg }}>
              {[["⚡", "10 Min", Colors.gold], ["🌿", "Organic", Colors.emerald], ["📍", "Koraput", "#06b6d4"], ["💳", "UPI & COD", "#8b5cf6"], ["🔄", "Returns", "#f97316"]].map(([ic, tx, cl]) => (
                <View key={tx} style={styles.badge}>
                  <Text style={{ fontSize: 14 }}>{ic}</Text>
                  <Text style={[styles.badgeText, { color: cl }]}>{tx}</Text>
                </View>
              ))}
            </ScrollView>

            {/* Categories */}
            <Text style={styles.sectionTitle}>Browse Categories</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: Spacing.lg }}>
              {categories.map((cat) => (
                <TouchableOpacity key={cat.id} onPress={() => setActiveCat(cat.name)}
                  style={[styles.catBtn, activeCat === cat.name && styles.catBtnActive]}>
                  <Text style={styles.catEmoji}>{cat.emoji}</Text>
                  <Text style={[styles.catName, activeCat === cat.name && { color: "#fff" }]}>{cat.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.sectionTitle}>
              {activeCat === "All" ? "All Products" : activeCat}
              <Text style={{ fontSize: 13, fontWeight: "400", color: Colors.text3 }}> ({filtered.length})</Text>
            </Text>
          </>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={{ fontSize: 48 }}>🔍</Text>
            <Text style={styles.emptyText}>Nothing found</Text>
          </View>
        }
        renderItem={renderProduct}
      />

      {/* Sticky cart bar */}
      {cartCount > 0 && (
        <TouchableOpacity onPress={() => navigation.navigate("Cart")} style={styles.cartBar}>
          <View style={styles.cartBarLeft}>
            <View style={styles.cartCount}><Text style={styles.cartCountText}>{cartCount}</Text></View>
            <Text style={styles.cartBarLabel}>items in cart</Text>
          </View>
          <Text style={styles.cartBarTotal}>₹{total} →</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  header: { backgroundColor: Colors.surface, borderBottomWidth: 1, borderBottomColor: Colors.border, paddingBottom: 12 },
  headerTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: Spacing.md, paddingBottom: 8 },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  logoBox: { width: 40, height: 40, borderRadius: 12, backgroundColor: Colors.gold, alignItems: "center", justifyContent: "center" },
  brand: { fontSize: 22, fontWeight: "800", color: Colors.text1 },
  deliveryTag: { fontSize: 10, color: Colors.emerald, fontWeight: "700" },
  avatarBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: Colors.gold, alignItems: "center", justifyContent: "center" },
  avatarText: { fontWeight: "800", fontSize: 16, color: "#0a0a0f" },
  locationRow: { paddingHorizontal: Spacing.md, marginBottom: 8 },
  locationText: { fontSize: 12, color: Colors.text2 },
  locationAddr: { fontWeight: "700", color: Colors.text1 },
  searchRow: { flexDirection: "row", alignItems: "center", marginHorizontal: Spacing.md, backgroundColor: Colors.card, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border },
  searchIcon: { paddingLeft: 12, fontSize: 16 },
  searchInput: { flex: 1, padding: 11, color: Colors.text1, fontSize: 13 },
  list: { padding: 16, paddingBottom: 120 },
  row: { justifyContent: "space-between", marginBottom: 12 },
  banner: { backgroundColor: "#1a2a3a", borderRadius: 20, padding: 24, flexDirection: "row", alignItems: "center", marginBottom: 8, borderWidth: 1, borderColor: Colors.border },
  bannerLabel: { fontSize: 9, color: Colors.gold, fontWeight: "700", letterSpacing: 2, marginBottom: 6 },
  bannerTitle: { fontSize: 22, fontWeight: "800", color: "#fff", marginBottom: 4 },
  bannerSub: { fontSize: 12, color: "rgba(255,255,255,0.6)", marginBottom: 14 },
  bannerBtn: { backgroundColor: Colors.gold, borderRadius: 10, paddingVertical: 8, paddingHorizontal: 16, alignSelf: "flex-start" },
  bannerBtnText: { fontWeight: "700", fontSize: 12, color: "#0a0a0f" },
  bannerEmoji: { fontSize: 64, marginLeft: 16 },
  dots: { flexDirection: "row", justifyContent: "center", gap: 6, marginBottom: Spacing.md },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "rgba(255,255,255,0.2)" },
  dotActive: { width: 22, backgroundColor: Colors.gold },
  badge: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: Colors.card, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, marginRight: 8, borderWidth: 1, borderColor: Colors.border },
  badgeText: { fontSize: 12, fontWeight: "600" },
  sectionTitle: { fontSize: 20, fontWeight: "800", color: Colors.text1, marginBottom: 12 },
  catBtn: { alignItems: "center", gap: 4, backgroundColor: Colors.card, borderRadius: 16, paddingVertical: 10, paddingHorizontal: 14, marginRight: 8, borderWidth: 1, borderColor: Colors.border, minWidth: 72 },
  catBtnActive: { backgroundColor: Colors.gold, borderColor: "transparent" },
  catEmoji: { fontSize: 22 },
  catName: { fontSize: 10, fontWeight: "700", color: Colors.text2 },
  card: { backgroundColor: Colors.card, borderRadius: 18, overflow: "hidden", borderWidth: 1, borderColor: Colors.border },
  cardImg: { height: 140, backgroundColor: "#0f0f17", position: "relative" },
  img: { width: "100%", height: "100%" },
  fallbackEmoji: { fontSize: 52, textAlign: "center", paddingTop: 40 },
  tagBadge: { position: "absolute", top: 8, left: 8, backgroundColor: Colors.emerald, borderRadius: 20, paddingHorizontal: 8, paddingVertical: 3 },
  tagText: { color: "#fff", fontSize: 8, fontWeight: "700" },
  discBadge: { position: "absolute", top: 8, right: 8, backgroundColor: Colors.gold, borderRadius: 20, paddingHorizontal: 8, paddingVertical: 3 },
  discText: { color: "#0a0a0f", fontSize: 8, fontWeight: "800" },
  cardBody: { padding: 12, gap: 4 },
  productName: { fontSize: 13, fontWeight: "600", color: Colors.text1, lineHeight: 18 },
  productUnit: { fontSize: 10, color: Colors.text3 },
  starsRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  star: { color: Colors.gold, fontSize: 10 },
  ratingNum: { fontSize: 10, color: Colors.text2 },
  priceRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 4 },
  price: { fontSize: 16, fontWeight: "800", color: Colors.text1 },
  mrp: { fontSize: 11, color: Colors.text3, textDecorationLine: "line-through" },
  addBtn: { backgroundColor: Colors.gold, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
  addBtnText: { fontWeight: "700", fontSize: 12, color: "#0a0a0f" },
  qtyControl: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: Colors.gold, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6 },
  qtyBtn: {},
  qtyBtnText: { fontWeight: "800", fontSize: 18, color: "#0a0a0f", lineHeight: 20 },
  qtyNum: { fontWeight: "800", fontSize: 13, color: "#0a0a0f", minWidth: 14, textAlign: "center" },
  empty: { alignItems: "center", paddingVertical: 60, gap: 12 },
  emptyText: { fontSize: 18, color: Colors.text2, fontWeight: "600" },
  cartBar: {
    position: "absolute", bottom: 20, left: 20, right: 20,
    backgroundColor: Colors.gold, borderRadius: 20, paddingVertical: 14, paddingHorizontal: 22,
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    shadowColor: Colors.gold, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.5, shadowRadius: 20, elevation: 12,
  },
  cartBarLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  cartCount: { backgroundColor: "rgba(0,0,0,0.15)", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 2 },
  cartCountText: { fontWeight: "800", fontSize: 14, color: "#0a0a0f" },
  cartBarLabel: { fontWeight: "700", fontSize: 14, color: "#0a0a0f" },
  cartBarTotal: { fontWeight: "800", fontSize: 16, color: "#0a0a0f" },
});
