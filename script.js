const startBtn = document.getElementById("startBtn");
const menuBox = document.getElementById("menuBox");

const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");

const formBox = document.getElementById("formBox");
const formTitle = document.getElementById("formTitle");

const backBtn = document.getElementById("backBtn");
const enterBtn = document.getElementById("enterBtn");

const usernameInput = document.getElementById("usernameInput");
const passwordInput = document.getElementById("passwordInput");

const modal = document.getElementById("modal");
const modalText = document.getElementById("modalText");
const closeModal = document.getElementById("closeModal");

let users = {};
let currentAction = "";

// START BUTTON: sembunyikan tombol, tampilkan menu
startBtn.addEventListener("click", () => {
  startBtn.style.display = "none";
  menuBox.classList.remove("hidden");
});

// LOGIN BUTTON: tampilkan form login
loginBtn.addEventListener("click", () => {
  currentAction = "login";
  menuBox.classList.add("hidden");
  formBox.classList.remove("hidden");
  formTitle.textContent = "LOGIN";
  resetFormStyle();
  clearInputs();
});

// REGISTER BUTTON: tampilkan form register
registerBtn.addEventListener("click", () => {
  currentAction = "register";
  menuBox.classList.add("hidden");
  formBox.classList.remove("hidden");
  formTitle.textContent = "CREATE ACCOUNT";
  resetFormStyle();
  clearInputs();
});

// BACK BUTTON: kembali ke menu
backBtn.addEventListener("click", () => {
  formBox.classList.add("hidden");
  menuBox.classList.remove("hidden");
});

// ENTER BUTTON: proses login atau register
enterBtn.addEventListener("click", () => {
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();


  // LOGIN KHUSUS CONFEST
if(usernameInput.value === "confest" && passwordInput.value === "berani") {
  // sembunyikan form login dan menu
  formBox.classList.add("hidden");
  menuBox.classList.add("hidden");

  // tampilkan prank scene
  const prankScene = document.getElementById("prankScene");
  prankScene.classList.remove("hidden");

  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");

  // tombol TIDAK tidak bisa diklik → bergerak random
  noBtn.addEventListener("mouseenter", () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.position = "absolute";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
  });

  // tombol IYA → membesar saat diklik
  yesBtn.addEventListener("click", () => {
    yesBtn.classList.add("expand");
    setTimeout(() => {
      alert("Yeay!aku tau kamu suka sama aku 😎");
    }, 2000);
  });

  // hentikan eksekusi login biasa
  return;
}

  if (!username || !password) {
    showModal("ERROR: Masukkan username dan password!", "error");
    return;
  }

  // Khusus admin
  if (username === ".One.") {
    if (password !== "Mikha44su") {
      showModal("ERROR: Password admin salah!", "error");
      return;
    }
    showModal("SUKSES: Login admin berhasil!", "success");
    setTimeout(() => {
      document.body.style.opacity = 0;
      setTimeout(() => {
        window.location.href = "home.html";
      }, 800);
    }, 500);
    return;
  }

  if (currentAction === "register") {
    if (users[username]) {
      showModal("ERROR: Username sudah terdaftar!", "error");
    } else {
      users[username] = password;
      showModal("SUKSES: Akun dibuat! Silahkan login.", "success");
      formBox.classList.add("hidden");
      menuBox.classList.remove("hidden");
    }
  } else if (currentAction === "login") {
    if (users[username] && users[username] === password) {
      showModal("SUKSES: Login berhasil!", "success");
      setTimeout(() => {
        document.body.style.opacity = 0;
        setTimeout(() => {
          window.location.href = "home.html";
        }, 800);
      }, 500);

      

    } else {
      showModal("ERROR: Username atau password salah!", "error");
    }
  }
});




// MODAL tampilkan pesan
function showModal(message, type) {
  modalText.textContent = message;
  modal.classList.remove("hidden", "success", "error");
  modal.classList.add("show", type);
}

// CLOSE MODAL
closeModal.addEventListener("click", () => {
  modal.classList.remove("show");
  setTimeout(() => modal.classList.add("hidden"), 300);
});

function resetFormStyle() {
  usernameInput.style.backgroundColor = "black";
  usernameInput.style.color = "#00ff88";
  passwordInput.style.backgroundColor = "black";
  passwordInput.style.color = "#00ff88";
}

function clearInputs() {
  usernameInput.value = "";
  passwordInput.value = "";
}



