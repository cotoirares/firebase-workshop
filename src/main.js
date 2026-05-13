import { auth, db } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";

import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp
} from "firebase/firestore";

const authView = document.getElementById("auth-view");
const appView = document.getElementById("app-view");
const emailInput = document.getElementById("email");
const passInput = document.getElementById("password");
const signupBtn = document.getElementById("signup-btn");
const signinBtn = document.getElementById("signin-btn");
const signoutBtn = document.getElementById("signout-btn");
const userEmail = document.getElementById("user-email");
const status = document.getElementById("status");
const form = document.getElementById("message-form");
const messageIn = document.getElementById("message-input");
const messagesEl = document.getElementById("messages");

signupBtn.addEventListener("click", async () => {
  try {
    await createUserWithEmailAndPassword(auth, emailInput.value, passInput.value);
  } catch (e) {
    status.textContent = e.message;
  }
});

signinBtn.addEventListener("click", async () => {
  try {
    await signInWithEmailAndPassword(auth, emailInput.value, passInput.value);
  } catch (e) {
    status.textContent = e.message;
  }
});

signoutBtn.addEventListener("click", () => signOut(auth));

onAuthStateChanged(auth, (user) => {
  if (user) {
    authView.classList.add("hidden");
    appView.classList.remove("hidden");
    userEmail.textContent = user.email;
    subscribe();
  }
  else {
    authView.classList.remove("hidden");
    appView.classList.add("hidden");
  }
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  await addDoc(collection(db, "messages"), {
    text: messageIn.value,
    email: auth.currentUser.email,
    createdAt: serverTimestamp()
  });
  messageIn.value = "";
});

function render(messages) {
  messagesEl.innerHTML = messages
    .map((m) => `<li><div>${escape(m.text)}</div><div class="meta">${escape(m.email)}</div></li>`)
    .join("");
}

function escape(s = "") {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function subscribe() {
  const q = query(collection(db, "messages"), orderBy("createdAt", "desc"));
  onSnapshot(q, (snap) => {
    render(snap.docs.map((d) => d.data()));
  });
}
