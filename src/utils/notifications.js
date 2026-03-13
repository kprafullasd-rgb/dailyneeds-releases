// src/utils/notifications.js
// Free push notifications via Expo Push Notification Service
// Requires: npx expo install expo-notifications expo-device

import { Platform } from "react-native";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../config/firebase";

let Notifications = null;
let Device = null;

// Lazy-load to avoid crash if packages not installed yet
const loadModules = async () => {
  try {
    Notifications = require("expo-notifications");
    Device = require("expo-device");
    return true;
  } catch {
    return false;
  }
};

/**
 * Register device for push notifications and save token to Firestore
 */
export const registerForPushNotifications = async (userId) => {
  const loaded = await loadModules();
  if (!loaded) {
    console.warn("expo-notifications not installed. Run: npx expo install expo-notifications expo-device");
    return null;
  }

  if (!Device.isDevice) {
    console.warn("Push notifications only work on physical devices.");
    return null;
  }

  // Set notification handler
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: true,
    }),
  });

  // Request permission
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== "granted") {
    console.warn("Push notification permission denied.");
    return null;
  }

  // Get Expo push token (free)
  const tokenData = await Notifications.getExpoPushTokenAsync({
    projectId: "dailyneeds",
  });
  const token = tokenData.data;

  // Android channel
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("orders", {
      name: "Order Updates",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#F5C842",
    });
  }

  // Save token to Firestore user profile
  if (userId && token) {
    try {
      await updateDoc(doc(db, "users", userId), { pushToken: token });
    } catch (e) {
      console.warn("Could not save push token:", e.message);
    }
  }

  return token;
};

/**
 * Show a local notification (works without internet)
 */
export const showLocalNotification = async (title, body, data = {}) => {
  const loaded = await loadModules();
  if (!loaded) return;

  await Notifications.scheduleNotificationAsync({
    content: { title, body, data, sound: true },
    trigger: null, // show immediately
  });
};

/**
 * Notification messages for each order status
 */
export const ORDER_NOTIFICATIONS = {
  confirmed:        { title: "✅ Order Confirmed!",          body: "Your order has been confirmed and will be prepared soon." },
  preparing:        { title: "👨‍🍳 Being Prepared",           body: "We are packing your fresh items right now!" },
  out_for_delivery: { title: "🛵 Out for Delivery!",         body: "Your order is on the way. Expected in ~10 minutes ⚡" },
  delivered:        { title: "📦 Order Delivered!",          body: "Enjoy your DailyNeeds delivery. Thanks for ordering!" },
  cancelled:        { title: "❌ Order Cancelled",           body: "Your order was cancelled. Contact support if needed." },
};
