const loginBox = document.getElementById("login-box");
const registerBox = document.getElementById("register-box");

const loginBtn = document.getElementById("login-btn");
const registerBtn = document.getElementById("register-btn");

const loginMsg = document.getElementById("login-msg");
const registerMsg = document.getElementById("register-msg");

document.getElementById("show-register").addEventListener("click", () => {
  loginBox.style.display = "none";
  registerBox.style.display = "block";
});

document.getElementById("show-login").addEventListener("click", () => {
  registerBox.style.display = "none";
  loginBox.style.display = "block";
});

// --- Regisztráció ---
registerBtn.addEventListener("click", async () => {
  const email = document.getElementById("register-email").value.trim();
  const password = document.getElementById("register-password").value.trim();
  const password2 = document.getElementById("register-password2").value.trim();

  if (!email || !password || !password2) {
    registerMsg.innerHTML = "<p style='color:red;'>Tölts ki minden mezőt!</p>";
    return;
  }
  if (password !== password2) {
    registerMsg.innerHTML =
      "<p style='color:red;'>A két jelszó nem egyezik!</p>";
    return;
  }

  try {
    const resp = await fetch("/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await resp.json();
    if (!resp.ok) {
      registerMsg.innerHTML = `<p style='color:red;'>${data.message}</p>`;
      return;
    }

    registerMsg.innerHTML = "<p style='color:green;'>Sikeres regisztráció!</p>";
    setTimeout(() => {
      registerBox.style.display = "none";
      loginBox.style.display = "block";
    }, 1000);
  } catch (err) {
    registerMsg.innerHTML = "<p style='color:red;'>Hiba a szerverrel</p>";
  }
});

// --- Bejelentkezés ---
loginBtn.addEventListener("click", async () => {
  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value.trim();

  if (!email || !password) {
    loginMsg.innerHTML = "<p style='color:red;'>Tölts ki minden mezőt!</p>";
    return;
  }

  try {
    const resp = await fetch("/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await resp.json();
    if (!resp.ok) {
      loginMsg.innerHTML = `<p style='color:red;'>${data.message}</p>`;
      return;
    }

    const modal = document.getElementById("success-modal");
    modal.style.display = "block";

    document.getElementById("close-modal").onclick = () => {
      modal.style.display = "none";
    };
    window.onclick = (e) => {
      if (e.target === modal) {
        modal.style.display = "none";
      }
    };
  } catch (err) {
    loginMsg.innerHTML = "<p style='color:red;'>Hiba a szerverrel</p>";
  }
});