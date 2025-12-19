// === SWEETALERT GLOBAL HELPER ===

const theme = {
  bg: "#f9d5ac",
  text: "#3a3226",
  border: "#3a3226",
};

// Success popup
function popupSuccess(title, text = "") {
  return Swal.fire({
    icon: "success",
    title,
    text,
    background: theme.bg,
    color: theme.text,
    confirmButtonColor: theme.text,
  });
}

// Error popup
function popupError(title, text = "") {
  return Swal.fire({
    icon: "error",
    title,
    text,
    background: theme.bg,
    color: theme.text,
    confirmButtonColor: theme.text,
  });
}

// Warning popup
function popupWarning(title, text = "") {
  return Swal.fire({
    icon: "warning",
    title,
    text,
    background: theme.bg,
    color: theme.text,
    confirmButtonColor: theme.text,
  });
}

// Premium gate popup
function popupProFeature() {
  return Swal.fire({
    icon: "lock",
    title: "Fitur Premium 🔒",
    text: "Upgrade ke PRO untuk menikmati Play Dialog",
    background: theme.bg,
    color: theme.text,
    showCancelButton: true,
    confirmButtonText: "Upgrade Sekarang",
    cancelButtonText: "Nanti",
    confirmButtonColor: theme.text,
    cancelButtonColor: "#999",
  }).then((result) => {
    if (result.isConfirmed) {
      window.location.href = "/upgrade.html";
    }
  });
}

// Logout confirm
function popupLogout(confirmCallback) {
  return Swal.fire({
    icon: "question",
    title: "Logout?",
    text: "Kamu yakin ingin keluar?",
    background: theme.bg,
    color: theme.text,
    showCancelButton: true,
    confirmButtonText: "Ya, Logout",
    cancelButtonText: "Batal",
    confirmButtonColor: theme.text,
  }).then((result) => {
    if (result.isConfirmed && typeof confirmCallback === "function") {
      confirmCallback();
    }
  });
}
