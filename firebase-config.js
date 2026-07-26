/* ==========================================================================
   Firebase Configuration & Initialization Module
   ========================================================================== */

// Firebase 설정 객체 (Vercel 환경변수 또는 직접 입력 설정 지원)
const firebaseConfig = {
  apiKey: window.FIREBASE_ENV?.FIREBASE_API_KEY || "YOUR_API_KEY",
  authDomain: window.FIREBASE_ENV?.FIREBASE_AUTH_DOMAIN || "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: window.FIREBASE_ENV?.FIREBASE_PROJECT_ID || "YOUR_PROJECT_ID",
  storageBucket: window.FIREBASE_ENV?.FIREBASE_STORAGE_BUCKET || "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: window.FIREBASE_ENV?.FIREBASE_MESSAGING_SENDER_ID || "YOUR_SENDER_ID",
  appId: window.FIREBASE_ENV?.FIREBASE_APP_ID || "YOUR_APP_ID"
};

let db = null;
let auth = null;
let isFirebaseActive = false;

// Firebase 초기화 함수
function initFirebase() {
  try {
    if (typeof firebase !== 'undefined' && firebaseConfig.apiKey !== "YOUR_API_KEY") {
      if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
      }
      auth = firebase.auth();
      db = firebase.firestore();
      isFirebaseActive = true;
      console.log("🔥 Firebase Auth & Firestore successfully connected!");
    } else {
      console.log("ℹ️ Firebase credentials not provided. Operating in LocalStorage Fallback Mode.");
    }
  } catch (err) {
    console.warn("⚠️ Firebase Initialization Warning:", err);
    isFirebaseActive = false;
  }
}

// 윈도우 로드 시 자동 초기화 시도
window.addEventListener('DOMContentLoaded', () => {
  initFirebase();
});
