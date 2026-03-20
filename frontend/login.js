const form = document.getElementById("loginForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const password = document.getElementById("password").value;

  // hardcoded password
  if (password === "admin123") {
    localStorage.setItem("isAdmin", "true");

    window.location.href = "admin.html";
  } else {
    alert("Wrong password");
  }
});