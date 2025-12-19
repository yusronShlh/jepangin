// =====================
// REGISTER
// =====================
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      Swal.fire({
        icon: "error",
        title: "Registrasi gagal",
        text: data.message || "Terjadi kesalahan",
        confirmButtonColor: "#3a3226",
      });
      return;
    }

    Swal.fire({
      icon: "success",
      title: "Registrasi berhasil 🎉",
      text: "Silakan login dengan akun kamu",
      confirmButtonColor: "#3a3226",
    }).then(() => {
      window.location.href = "/login.html";
    });
  });
}

// =====================
// LOGIN
// =====================
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      Swal.fire({
        icon: "error",
        title: "Login gagal",
        text: data.message || "Email atau password salah",
        confirmButtonColor: "#3a3226",
      });
      return;
    }

    localStorage.setItem("token", data.token);

    Swal.fire({
      icon: "success",
      title: "Login berhasil 👋",
      text: "Selamat datang di Kaiwa Easy",
      timer: 1500,
      showConfirmButton: false,
    }).then(() => {
      window.location.href = "/index.html";
    });
  });
}

// =====================
// PROTECT INDEX PAGE
// =====================
if (window.location.pathname === "/index.html") {
  const token = localStorage.getItem("token");
  if (!token) {
    Swal.fire({
      icon: "warning",
      title: "Akses dibatasi",
      text: "Silakan login terlebih dahulu",
      confirmButtonColor: "#3a3226",
    }).then(() => {
      window.location.href = "/login.html";
    });
  }
}
