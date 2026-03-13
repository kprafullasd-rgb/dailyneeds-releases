// src/screens/SplashScreen.js
import React, { useEffect } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { Colors } from "../config/theme";

export default function SplashScreen() {
  const opacity = new Animated.Value(0);
  const scale = new Animated.Value(0.8);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, friction: 5, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoWrap, { opacity, transform: [{ scale }] }]}>
        <View style={styles.iconBox}>
          <Text style={styles.icon}>🛒</Text>
        </View>
        <Text style={styles.brand}>
          Daily<Text style={styles.gold}>Needs</Text>
        </Text>
        <Text style={styles.tagline}>⚡ 10-Minute Delivery · Koraput</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg, alignItems: "center", justifyContent: "center" },
  logoWrap: { alignItems: "center", gap: 14 },
  iconBox: {
    width: 80, height: 80, borderRadius: 22,
    backgroundColor: Colors.gold,
    alignItems: "center", justifyContent: "center",
    shadowColor: Colors.gold, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.5, shadowRadius: 20, elevation: 12,
  },
  icon: { fontSize: 38 },
  brand: { fontSize: 36, fontWeight: "800", color: Colors.text1, letterSpacing: -0.5 },
  gold: { color: Colors.gold },
  tagline: { fontSize: 13, color: Colors.emerald, fontWeight: "700", letterSpacing: 0.5 },
});
