// App.js
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View, Text, TouchableOpacity } from "react-native";
import Toast from "react-native-toast-message";

import { AuthProvider, useAuth } from "./src/context/AuthContext";
import { CartProvider } from "./src/context/CartContext";
import { products } from "./src/data/products";
import { Colors } from "./src/config/theme";
import { registerForPushNotifications } from "./src/utils/notifications";

import SplashScreen         from "./src/screens/SplashScreen";
import AuthScreen           from "./src/screens/AuthScreen";
import HomeScreen           from "./src/screens/HomeScreen";
import CartScreen           from "./src/screens/CartScreen";
import CheckoutScreen       from "./src/screens/CheckoutScreen";
import OrderSuccessScreen   from "./src/screens/OrderSuccessScreen";
import OrdersScreen         from "./src/screens/OrdersScreen";
import OrderTrackingScreen  from "./src/screens/OrderTrackingScreen";
import ProfileScreen        from "./src/screens/ProfileScreen";
import AdminDashboard       from "./src/screens/admin/AdminDashboard";

const Stack = createStackNavigator();
const Tab   = createBottomTabNavigator();

const screenOptions = {
  headerStyle: {
    backgroundColor: Colors.surface,
    shadowColor: "transparent",
    elevation: 0,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitleStyle: { color: Colors.text1, fontWeight: "800", fontSize: 18 },
  headerTintColor: Colors.gold,
  cardStyle: { backgroundColor: Colors.bg },
};

function TabNavigator() {
  const { isAdmin } = useAuth();

  return (
    <Tab.Navigator
      screenOptions={{
        ...screenOptions,
        tabBarStyle: {
          backgroundColor: Colors.surface,
          borderTopColor: Colors.border,
          borderTopWidth: 1,
          height: 62,
          paddingBottom: 8,
        },
        tabBarActiveTintColor: Colors.gold,
        tabBarInactiveTintColor: Colors.text3,
        tabBarLabelStyle: { fontSize: 11, fontWeight: "700" },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 22, color }}>🏠</Text>,
        }}
      />
      <Tab.Screen
        name="Orders"
        component={OrdersScreen}
        options={{
          title: "My Orders",
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 22, color }}>📦</Text>,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 22, color }}>👤</Text>,
        }}
      />
      {isAdmin && (
        <Tab.Screen
          name="Admin"
          component={AdminDashboard}
          options={{
            title: "Admin",
            tabBarIcon: ({ color }) => <Text style={{ fontSize: 22, color }}>🛡️</Text>,
          }}
        />
      )}
    </Tab.Navigator>
  );
}

function AppNavigator() {
  const { user, loading } = useAuth();

  // Register push notifications when user logs in
  useEffect(() => {
    if (user?.uid) {
      registerForPushNotifications(user.uid).catch(() => {});
    }
  }, [user?.uid]);

  if (loading) return <SplashScreen />;

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      {!user ? (
        <Stack.Screen
          name="Auth"
          component={AuthScreen}
          options={{ headerShown: false }}
        />
      ) : (
        <>
          <Stack.Screen name="Main"          component={TabNavigator}        options={{ headerShown: false }} />
          <Stack.Screen name="Cart"          component={CartScreen}          options={{ title: "My Cart" }} />
          <Stack.Screen name="Checkout"      component={CheckoutScreen}      options={{ title: "Checkout" }} />
          <Stack.Screen name="OrderSuccess"  component={OrderSuccessScreen}  options={{ headerShown: false }} />
          <Stack.Screen name="OrderTracking" component={OrderTrackingScreen} options={{ title: "Track Order" }} />
        </>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider products={products}>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
        <Toast />
      </CartProvider>
    </AuthProvider>
  );
}
