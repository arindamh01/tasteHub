export function requireAuthOrRedirect() {
  if (!localStorage.getItem("token")) {
    window.location.href = "/src/pages/login.html";
  }
}

export function logout() {
  localStorage.removeItem("token");
  window.location.href = "/src/pages/login.html";
}
