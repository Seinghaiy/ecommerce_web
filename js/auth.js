// Practice login/register using localStorage. NOT secure: a real shop needs a server.
async function hash(text) {
  if (!window.crypto || !crypto.subtle) return btoa(unescape(encodeURIComponent(text)));
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, "0")).join("");
}
const message = document.querySelector("#auth-message");
const value = id => document.querySelector("#" + id).value;

const registerForm = document.querySelector("#register-form");
if (registerForm) {
  registerForm.addEventListener("submit", async e => {
    e.preventDefault();
    const email = value("email").trim().toLowerCase();
    const users = Store.get("users", []);
    if (!value("name").trim()) return message.textContent = "Please enter your name.";
    if (value("password") !== value("confirm")) return message.textContent = "Passwords do not match.";
    if (users.some(u => u.email === email)) return message.textContent = "This email is already registered.";
    const user = { name: value("name").trim(), email, password: await hash(value("password")) };
    Store.set("users", [...users, user]);
    Store.set("currentUser", { name: user.name, email });
    location.href = "../index.html";
  });
}

const loginForm = document.querySelector("#login-form");
if (loginForm) {
  loginForm.addEventListener("submit", async e => {
    e.preventDefault();
    const email = value("email").trim().toLowerCase();
    const password = await hash(value("password"));
    const user = Store.get("users", []).find(u => u.email === email && u.password === password);
    if (!user) return message.textContent = "Wrong email or password.";
    Store.set("currentUser", { name: user.name, email });
    location.href = "../index.html";
  });
}
