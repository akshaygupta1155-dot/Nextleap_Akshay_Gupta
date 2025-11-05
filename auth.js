// Firebase v10 modular SDK via CDN
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  signOut as firebaseSignOut,
} from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";
import { firebaseConfig } from "./firebase-config.js";

function getOrInitApp() {
  if (getApps().length) return getApps()[0];
  return initializeApp(firebaseConfig);
}

const app = getOrInitApp();
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

const el = {
  signIn: document.getElementById("googleSignIn"),
  signOut: document.getElementById("signOut"),
  userPanel: document.getElementById("userPanel"),
  userPhoto: document.getElementById("userPhoto"),
  userName: document.getElementById("userName"),
  userEmail: document.getElementById("userEmail"),
  message: document.getElementById("message"),
};

function setMessage(text, type = "") {
  el.message.textContent = text || "";
  el.message.className = `message ${type}`.trim();
}

function showUser(user) {
  if (!user) {
    el.userPanel.classList.add("hidden");
    el.signIn.disabled = false;
    return;
  }
  el.userPhoto.src = user.photoURL || "";
  el.userPhoto.alt = user.displayName || "User avatar";
  el.userName.textContent = user.displayName || "Unnamed";
  el.userEmail.textContent = user.email || "";
  el.userPanel.classList.remove("hidden");
  el.signIn.disabled = true;
}

el.signIn.addEventListener("click", async () => {
  setMessage("Signing in...");
  try {
    await signInWithPopup(auth, provider);
    setMessage("");
  } catch (err) {
    console.error(err);
    setMessage(err.message || "Failed to sign in", "error");
  }
});

el.signOut.addEventListener("click", async () => {
  setMessage("Signing out...");
  try {
    await firebaseSignOut(auth);
    setMessage("Signed out", "success");
  } catch (err) {
    console.error(err);
    setMessage(err.message || "Failed to sign out", "error");
  }
});

onAuthStateChanged(auth, (user) => {
  showUser(user);
});


