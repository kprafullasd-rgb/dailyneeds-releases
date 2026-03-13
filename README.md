# 🛒 DailyNeeds — React Native App

A full-featured grocery delivery mobile app for Koraput, Odisha.

---

## ✨ Features
- 🔐 Firebase Auth (Sign Up / Login / Forgot Password)
- 📍 Google Maps location picker on sign-up
- 🛍️ Full product catalog with cart
- 💳 Razorpay UPI payments (PhonePe, Google Pay)
- 💵 Cash on Delivery
- 💬 WhatsApp order alerts to shop owner
- 📦 Real-time order tracking
- 🛡️ Admin panel (manage & update all orders)
- 🔥 Firebase Firestore backend

---

## 🚀 Setup Guide (Step by Step)

### 1. Install Node.js & Expo
```bash
# Install Node.js from https://nodejs.org (v18+)
npm install -g expo-cli eas-cli
```

### 2. Clone & Install Dependencies
```bash
# Unzip the project folder
cd dailyneeds
npm install
```

### 3. Setup Firebase
1. Go to https://console.firebase.google.com
2. Click **"Add project"** → name it `DailyNeeds`
3. In the project, click **"Add app"** → choose **Android**
   - Package: `com.koraput.dailyneeds`
   - Download `google-services.json` → place in `android/app/`
4. Add another app → choose **iOS**
   - Bundle ID: `com.koraput.dailyneeds`
   - Download `GoogleService-Info.plist` → place in `ios/DailyNeeds/`
5. Go to **Project Settings** → scroll to "Your apps" → copy the config
6. Open `src/config/firebase.js` and replace `YOUR_*` values:

```js
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "dailyneeds-xxxxx.firebaseapp.com",
  projectId: "dailyneeds-xxxxx",
  storageBucket: "dailyneeds-xxxxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123:web:abc123",
};
```

7. In Firebase Console:
   - **Authentication** → Enable **Email/Password**
   - **Firestore** → Create database in **production mode**
   - Set Firestore rules:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth.uid == uid;
    }
    match /orders/{orderId} {
      allow create: if request.auth != null;
      allow read, update: if request.auth != null && 
        (resource.data.customer.uid == request.auth.uid || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
    }
  }
}
```

### 4. Setup Razorpay
1. Go to https://razorpay.com → Sign Up (free)
2. **Dashboard → Settings → API Keys → Generate Test Key**
3. Copy the **Key ID** (starts with `rzp_test_...`)
4. Open `src/utils/razorpay.js` → replace:
```js
const RAZORPAY_KEY_ID = "rzp_test_YOUR_KEY_HERE";
```
5. For live payments: switch to **Live Mode** in Razorpay dashboard and use live key

### 5. Setup WhatsApp Alerts
Open `src/utils/whatsapp.js` → replace with your phone number:
```js
const OWNER_PHONE = "91XXXXXXXXXX"; // Your number with country code
```

### 6. Make Yourself Admin
After creating your account:
1. Go to **Firebase Console → Firestore**
2. Find your document in `users` collection
3. Change `"role": "customer"` → `"role": "admin"`
4. The Admin tab will appear in your app automatically

### 7. Run the App
```bash
npx expo start

# Scan QR with Expo Go app on your phone
# OR run on emulator:
npx expo run:android
npx expo run:ios
```

---

## 📲 Build for Production (APK/IPA)

```bash
# Login to Expo
eas login

# Build Android APK
eas build --platform android --profile preview

# Build iOS IPA
eas build --platform ios

# Build for Play Store / App Store
eas build --platform android --profile production
eas build --platform ios --profile production
```

---

## 📁 Project Structure

```
dailyneeds/
├── App.js                          # Root navigation
├── app.json                        # Expo config
├── package.json
└── src/
    ├── config/
    │   ├── firebase.js             # Firebase setup ← ADD YOUR KEYS HERE
    │   └── theme.js                # Colors & spacing
    ├── context/
    │   ├── AuthContext.js          # Firebase auth state
    │   └── CartContext.js          # Cart state
    ├── data/
    │   └── products.js             # Product catalog
    ├── screens/
    │   ├── SplashScreen.js
    │   ├── AuthScreen.js           # Sign up + Login + Map
    │   ├── HomeScreen.js           # Product listing
    │   ├── CartScreen.js
    │   ├── CheckoutScreen.js       # Payment selection
    │   ├── OrderSuccessScreen.js
    │   ├── OrdersScreen.js         # Order history
    │   ├── ProfileScreen.js
    │   └── admin/
    │       └── AdminDashboard.js   # Admin order management
    └── utils/
        ├── razorpay.js             # Payment gateway ← ADD YOUR KEY
        ├── whatsapp.js             # Order notifications ← ADD YOUR NUMBER
        └── orders.js               # Firestore order operations
```

---

## 💬 Support
WhatsApp: +91 89215 32099
Location: Koraput, Odisha — 764020
Hours: 7 AM – 10 PM, All days
