// All communication with the backend happens here.
const API_URL = location.port === "5500" ? `http://${location.hostname}:3000/api` : "/api";

async function api(path, method = "GET", body) {
  const token = Store.get("token", null);
  let res;
  try {
    res = await fetch(API_URL + path, {
      method,
      headers: { "Content-Type": "application/json", ...(token && { Authorization: "Bearer " + token }) },
      body: body && JSON.stringify(body)
    });
  } catch (e) {
    throw new Error("Cannot reach the server. Is the backend running?");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && token) { Store.remove("token"); Store.remove("currentUser"); }
    throw Object.assign(new Error(data.message || "Request failed"), { status: res.status });
  }
  return data;
}
