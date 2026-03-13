// src/screens/AuthScreen.js
import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, ActivityIndicator, Alert, KeyboardAvoidingView, Platform,
} from "react-native";
import * as Location from "expo-location";
import MapView, { Marker } from "react-native-maps";
import { useAuth } from "../context/AuthContext";
import { Colors, Radius, Spacing } from "../config/theme";

function Field({ placeholder, value, onChangeText, type = "default", secure = false, error }) {
  return (
    <View style={styles.fieldWrap}>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={Colors.text3}
        value={value}
        onChangeText={onChangeText}
        keyboardType={type}
        secureTextEntry={secure}
        autoCapitalize={type === "email-address" ? "none" : "words"}
        style={[styles.input, error && styles.inputError]}
      />
      {error && <Text style={styles.errText}>{error}</Text>}
    </View>
  );
}

export default function AuthScreen() {
  const { signUp, logIn, resetPassword } = useAuth();
  const [mode, setMode] = useState("signup"); // signup | login | forgot
  const [loading, setLoading] = useState(false);
  const [locLoading, setLocLoading] = useState(false);

  const [form, setForm] = useState({ name: "", phone: "", email: "", password: "" });
  const [address, setAddress] = useState("");
  const [location, setLocation] = useState(null);
  const [errors, setErrors] = useState({});

  const set = (k, v) => { setForm((f) => ({ ...f, [k]: v })); setErrors((e) => ({ ...e, [k]: null })); };

  const detectLocation = async () => {
    setLocLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") { Alert.alert("Permission denied", "Please enable location access in Settings."); setLocLoading(false); return; }
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
      const { latitude, longitude } = pos.coords;
      setLocation({ latitude, longitude });
      const [geo] = await Location.reverseGeocodeAsync({ latitude, longitude });
      if (geo) {
        const addr = [geo.name, geo.street, geo.subregion, geo.city, geo.region, geo.postalCode].filter(Boolean).join(", ");
        setAddress(addr);
      }
    } catch (e) {
      Alert.alert("Error", "Could not detect location. Please enter manually.");
    }
    setLocLoading(false);
  };

  const validate = () => {
    const e = {};
    if (mode === "signup") {
      if (!form.name.trim()) e.name = "Name is required";
      if (!/^\d{10}$/.test(form.phone)) e.phone = "Enter valid 10-digit phone number";
    }
    if (!form.email.includes("@")) e.email = "Enter a valid email address";
    if (mode !== "forgot" && form.password.length < 6) e.password = "Password must be at least 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      if (mode === "signup") {
        await signUp({ name: form.name, phone: form.phone, email: form.email, password: form.password, address, location });
      } else if (mode === "login") {
        await logIn(form.email, form.password);
      } else {
        await resetPassword(form.email);
        Alert.alert("Email Sent", "Check your email to reset your password.");
        setMode("login");
      }
    } catch (e) {
      const msg = e.code === "auth/user-not-found" ? "No account with this email."
        : e.code === "auth/wrong-password" ? "Incorrect password."
        : e.code === "auth/email-already-in-use" ? "This email is already registered."
        : e.message;
      Alert.alert("Error", msg);
    }
    setLoading(false);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Logo */}
        <View style={styles.logoRow}>
          <View style={styles.logoBox}><Text style={styles.logoIcon}>🛒</Text></View>
          <View>
            <Text style={styles.brand}>Daily<Text style={{ color: Colors.gold }}>Needs</Text></Text>
            <Text style={styles.tagline}>⚡ 10-min delivery · Koraput</Text>
          </View>
        </View>

        {/* Title */}
        <Text style={styles.title}>
          {mode === "signup" ? "Create Account" : mode === "login" ? "Welcome Back" : "Reset Password"}
        </Text>
        <Text style={styles.subtitle}>
          {mode === "signup" ? "Join us for lightning-fast grocery delivery"
            : mode === "login" ? "Sign in to your DailyNeeds account"
            : "Enter your email and we'll send a reset link"}
        </Text>

        {/* Tabs */}
        {mode !== "forgot" && (
          <View style={styles.tabs}>
            {["signup", "login"].map((m) => (
              <TouchableOpacity key={m} onPress={() => { setMode(m); setErrors({}); }}
                style={[styles.tab, mode === m && styles.tabActive]}>
                <Text style={[styles.tabText, mode === m && styles.tabTextActive]}>
                  {m === "signup" ? "Sign Up" : "Log In"}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Fields */}
        <View style={styles.form}>
          {mode === "signup" && <Field placeholder="Full Name" value={form.name} onChangeText={(v) => set("name", v)} error={errors.name} />}
          {mode === "signup" && <Field placeholder="Phone Number" value={form.phone} onChangeText={(v) => set("phone", v)} type="phone-pad" error={errors.phone} />}
          <Field placeholder="Email Address" value={form.email} onChangeText={(v) => set("email", v)} type="email-address" error={errors.email} />
          {mode !== "forgot" && <Field placeholder="Password" value={form.password} onChangeText={(v) => set("password", v)} secure error={errors.password} />}

          {/* Location (signup only) */}
          {mode === "signup" && (
            <View style={styles.locationSection}>
              <Text style={styles.sectionLabel}>📍 DELIVERY LOCATION</Text>

              <TouchableOpacity onPress={detectLocation} disabled={locLoading} style={styles.locBtn}>
                {locLoading
                  ? <ActivityIndicator color={Colors.emerald} size="small" />
                  : <Text style={styles.locBtnIcon}>📍</Text>}
                <Text style={styles.locBtnText}>
                  {locLoading ? "Detecting location…" : "Use My Current Location"}
                </Text>
              </TouchableOpacity>

              {location && (
                <MapView
                  style={styles.map}
                  initialRegion={{ ...location, latitudeDelta: 0.01, longitudeDelta: 0.01 }}
                  region={{ ...location, latitudeDelta: 0.01, longitudeDelta: 0.01 }}
                >
                  <Marker coordinate={location} title="Delivery Location" />
                </MapView>
              )}

              <TextInput
                placeholder="Full address (or type manually)"
                placeholderTextColor={Colors.text3}
                value={address}
                onChangeText={setAddress}
                multiline
                numberOfLines={2}
                style={[styles.input, { minHeight: 60 }]}
              />
              <Text style={styles.hint}>Delivering to Koraput & nearby areas · PIN 764020</Text>
            </View>
          )}

          {/* Submit */}
          <TouchableOpacity onPress={handleSubmit} disabled={loading} style={styles.submitBtn}>
            {loading
              ? <ActivityIndicator color="#0a0a0f" />
              : <Text style={styles.submitText}>
                  {mode === "signup" ? "Create My Account →"
                    : mode === "login" ? "Sign In →"
                    : "Send Reset Link"}
                </Text>}
          </TouchableOpacity>

          {mode === "login" && (
            <TouchableOpacity onPress={() => setMode("forgot")} style={styles.forgotBtn}>
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>
          )}
          {mode === "forgot" && (
            <TouchableOpacity onPress={() => setMode("login")} style={styles.forgotBtn}>
              <Text style={styles.forgotText}>← Back to Login</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  content: { padding: Spacing.lg, paddingBottom: 60 },
  logoRow: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: Spacing.xl },
  logoBox: { width: 52, height: 52, borderRadius: 14, backgroundColor: Colors.gold, alignItems: "center", justifyContent: "center" },
  logoIcon: { fontSize: 26 },
  brand: { fontSize: 24, fontWeight: "800", color: Colors.text1 },
  tagline: { fontSize: 11, color: Colors.emerald, fontWeight: "700" },
  title: { fontSize: 28, fontWeight: "800", color: Colors.text1, marginBottom: 6 },
  subtitle: { fontSize: 13, color: Colors.text2, marginBottom: Spacing.lg, lineHeight: 20 },
  tabs: { flexDirection: "row", backgroundColor: "#0f0f17", borderRadius: Radius.md, padding: 4, marginBottom: Spacing.lg },
  tab: { flex: 1, paddingVertical: 10, alignItems: "center", borderRadius: 10 },
  tabActive: { backgroundColor: Colors.gold },
  tabText: { fontWeight: "700", fontSize: 14, color: Colors.text2 },
  tabTextActive: { color: "#0a0a0f" },
  form: { gap: 12 },
  fieldWrap: { gap: 4 },
  input: {
    backgroundColor: "#0f0f17",
    borderWidth: 1.5, borderColor: "rgba(255,255,255,0.09)",
    borderRadius: Radius.md, padding: 14,
    color: Colors.text1, fontSize: 14,
  },
  inputError: { borderColor: Colors.red },
  errText: { fontSize: 11, color: Colors.red, paddingLeft: 4 },
  locationSection: { gap: 10, marginTop: 4 },
  sectionLabel: { fontSize: 10, fontWeight: "700", color: Colors.text3, letterSpacing: 2 },
  locBtn: {
    flexDirection: "row", alignItems: "center", gap: 10,
    padding: 14, borderRadius: Radius.md,
    backgroundColor: "rgba(16,185,129,0.08)",
    borderWidth: 1.5, borderColor: "rgba(16,185,129,0.3)",
  },
  locBtnIcon: { fontSize: 18 },
  locBtnText: { fontWeight: "700", fontSize: 14, color: Colors.emerald },
  map: { width: "100%", height: 180, borderRadius: Radius.md, overflow: "hidden" },
  hint: { fontSize: 11, color: Colors.text3 },
  submitBtn: {
    backgroundColor: Colors.gold, borderRadius: Radius.md,
    padding: 16, alignItems: "center", marginTop: 8,
    shadowColor: Colors.gold, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 16, elevation: 8,
  },
  submitText: { fontWeight: "800", fontSize: 16, color: "#0a0a0f" },
  forgotBtn: { alignItems: "center", paddingVertical: 8 },
  forgotText: { fontSize: 13, color: Colors.gold, fontWeight: "600" },
});
