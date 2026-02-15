const calcOption = document.getElementById("calcOption");
const logoutOption = document.getElementById("logoutOption");

const calcModal = document.getElementById("calcModal");
const closeCalc = document.getElementById("closeCalc");
const calcDisplay = document.getElementById("calcDisplay");
const calcButtons = document.querySelectorAll(".calc-btn");

let calcExpression = "";

// Klik gambar kalkulator
calcOption.addEventListener("click", () => {
  calcModal.classList.remove("hidden");
  calcModal.classList.add("show");
  calcExpression = "";
  calcDisplay.value = "0";
});

// Tutup modal
closeCalc.addEventListener("click", () => {
  calcModal.classList.remove("show");
  setTimeout(() => calcModal.classList.add("hidden"), 300);
});

// Kalkulator logic
calcButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const val = btn.textContent;

    if (btn.classList.contains("clear")) { calcExpression = ""; calcDisplay.value = "0"; return; }
    if (btn.classList.contains("equal")) {
      try { const result = eval(calcExpression); calcDisplay.value = result; calcExpression = result.toString(); }
      catch { calcDisplay.value = "ERROR"; calcExpression = ""; }
      return;
    }

    calcExpression += val;
    calcDisplay.value = calcExpression;
  });
});

// Elements AI
const aiOption = document.getElementById("aiOption");
const aiModal = document.getElementById("aiModal");
const closeAI = document.getElementById("closeAI");
const chatBox = document.getElementById("chatBox");
const chatInput = document.getElementById("chatInput");
const sendChat = document.getElementById("sendChat");

// Buka AI
// Buka AI
aiOption.addEventListener("click", () => {
  aiModal.classList.remove("hidden");
  aiModal.classList.add("show");
  chatBox.innerHTML = "";

  // PESAN AWAL OTOMATIS
  appendMessage("AI", "Hai, maaf jika websitenya masih seperti ini. Silahkan ketikkan 'admin' jika ada masukan ya.");
});

// Tutup AI
closeAI.addEventListener("click", () => {
  aiModal.classList.remove("show");
  setTimeout(() => aiModal.classList.add("hidden"), 300);
});

// Kirim pesan
sendChat.addEventListener("click", () => {
  const userMsg = chatInput.value.trim();
  if (!userMsg) return;
  appendMessage("Kamu", userMsg);
  chatInput.value = "";

  setTimeout(() => {
    const botMsg = generateAIResponse(userMsg);
    appendMessage("AI", botMsg);
  }, 500);
});

// Append pesan ke chatBox
function appendMessage(sender, msg) {
  chatBox.innerHTML += `<p><strong>${sender}:</strong> ${msg}</p>`;
  chatBox.scrollTop = chatBox.scrollHeight;
}

// AI sederhana offline
function generateAIResponse(msg) {
  msg = msg.toLowerCase();
  if (msg.includes("halo") || msg.includes("hi")) return "Halo! Apa kabar?";
  if (msg.includes("nama kamu")) return "Aku AI retro kamu 😎";
  if (msg.includes("kalkulator")) return "Klik ikon kalkulator di home ya!";
  if (msg.includes("admin")) return "silahkan follow instagramnya ya @one.and.only.one_ maaciw";
  if (msg.includes("help")) return "saya hanya bisa merespon,(halo,nama kamu,kalkulator,admin)";
  return "Hehe, aku tidak mengerti 😅 Tapi terus coba ketik yang lain!";
}



// Logout klik gambar
logoutOption.addEventListener("click", () => {
  window.location.href = "index.html";
});

