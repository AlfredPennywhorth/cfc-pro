const firebaseConfig = {
    apiKey: "AIzaSyBHG6ckfNldg8vYm9TwU_zSmCGyPLQdnQY",
    authDomain: "cfc-pro.firebaseapp.com",
    projectId: "cfc-pro",
    storageBucket: "cfc-pro.firebasestorage.app",
    messagingSenderId: "59984327605",
    appId: "1:59984327605:web:f7efb64917777fb4b7dffc"
};

// Initialize Firebase using the compat libraries loaded in index.html
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Tornar o db acessível globalmente para o app.js
window.db = db;
