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
