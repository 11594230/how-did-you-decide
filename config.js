// Firebase settings (the same database as All In Quiz).
// Sessions are stored under games/D_CODE, so your existing database rules already cover them.
// To try demo mode on one computer, add ?demo to the web address.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyCxz8Rx_3pHQQgU_GNXnbpLxi0WO9m8KRs",
  authDomain: "all-in-quiz-e4160.firebaseapp.com",
  databaseURL: "https://all-in-quiz-e4160-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "all-in-quiz-e4160",
  storageBucket: "all-in-quiz-e4160.firebasestorage.app",
  messagingSenderId: "1001351817975",
  appId: "1:1001351817975:web:14c4481cef93640d5b01f2"
};

window.HDYD_CONFIG = {
  maxPicks: 3,              // how many extra findings each student can ask for per case
  splitQuotesDefault: true  // anchoring demo ticked by default on the host start screen
};
