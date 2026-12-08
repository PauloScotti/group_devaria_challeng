const KEYS = ["token", "nome", "email", "avatar", "id"];

export function endSession() {
  KEYS.forEach((key) => localStorage.removeItem(key));
}

export function hasSession() {
  return Boolean(localStorage.getItem("token"));
}
