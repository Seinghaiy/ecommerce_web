// Register and login through the backend.
function handleAuth(formId, path, getBody) {
  const form = document.querySelector(formId);
  if (!form) return;
  const message = document.querySelector("#auth-message");
  const value = id => document.querySelector("#" + id).value;
  form.addEventListener("submit", async e => {
    e.preventDefault();
    message.textContent = "";
    if (document.querySelector("#confirm") && value("password") !== value("confirm")) {
      message.textContent = "Passwords do not match.";
      return;
    }
    try {
      const data = await api(path, "POST", getBody(value));
      Store.set("token", data.token);
      Store.set("currentUser", data.user);
      location.href = "../index.html";
    } catch (err) { message.textContent = err.message; }
  });
}
handleAuth("#register-form", "/auth/register", v => ({ name: v("name"), email: v("email"), password: v("password") }));
handleAuth("#login-form", "/auth/login", v => ({ email: v("email"), password: v("password") }));
