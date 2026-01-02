// Firebase Configuration
// IMPORTANT: Replace the configuration values with your own Firebase project values
// Get these from: Firebase Console > Project Settings > General > Your apps

const firebaseConfig = {
  apiKey: "AIzaSyB7pUHGQZOV0HHJFM0wzeyuttXHtCIW6PU",
  authDomain: "dormitory-6ee09.firebaseapp.com",
  projectId: "dormitory-6ee09",
  storageBucket: "dormitory-6ee09.firebasestorage.app",
  messagingSenderId: "729532063052",
  appId: "1:729532063052:web:7aa3c7ede6fd8325cc43e9",
};

// Initialize Firebase
let app;
let auth;
let db;

try {
  // Check if Firebase is already initialized
  app = firebase.app();
  auth = firebase.auth();
} catch (error) {
  // Initialize Firebase if not already initialized
  if (!firebase.apps.length) {
    app = firebase.initializeApp(firebaseConfig);
    auth = firebase.auth();
  }
}

// Always initialize Firestore (works whether app was already initialized or not)
db = firebase.firestore();

// Export auth and db for use in other files
window.auth = auth;
window.db = db;
