/* ===== CALI CHATBOT LOGIC ===== */
const caliWindow = document.getElementById("caliWindow");
const caliMessages = document.getElementById("caliMessages");
const caliOptions = document.getElementById("caliOptions");

let language = navigator.language.startsWith("fr")
  ? "fr"
  : navigator.language.startsWith("de")
  ? "de"
  : "en";

function toggleCali() {
  caliWindow.classList.toggle("open");
}

function setLanguage(lang) {
  language = lang;
  location.reload();
}

function showMessage(text) {
  const msg = document.createElement("div");
  msg.classList.add("cali-message");
  msg.innerHTML = text;
  caliMessages.appendChild(msg);
  caliMessages.scrollTop = caliMessages.scrollHeight;
}

function showOptions(options) {
  caliOptions.innerHTML = "";
  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.classList.add("cali-option");
    btn.textContent = opt.text;
    btn.onclick = opt.action;
    caliOptions.appendChild(btn);
  });
}

/* ===== MULTI-LANGUAGE SUPPORT ===== */
const messages = {
  en: {
    hi: "👋 Hi there! I’m Cali, your OfficeCalin25 assistant.",
    help: "How can I help you today?",
    options: [
      { text: "💬 Chat on WhatsApp", action: () => window.open("https://wa.me/41793851506") },
      { text: "📧 Send Email", action: () => (window.location = "mailto:officecalin25@gmail.com") },
      { text: "🌐 View Packages", action: () => window.scrollTo(0, document.body.scrollHeight / 3) },
      { text: "🧠 Read Blog", action: () => (window.location = "blog/post1.html") }
    ]
  },
  fr: {
    hi: "👋 Salut ! Je suis Cali, ton assistant OfficeCalin25.",
    help: "Comment puis-je t’aider aujourd’hui ?",
    options: [
      { text: "💬 Discuter sur WhatsApp", action: () => window.open("https://wa.me/41793851506") },
      { text: "📧 Envoyer un Email", action: () => (window.location = "mailto:officecalin25@gmail.com") },
      { text: "🌐 Voir les Offres", action: () => window.scrollTo(0, document.body.scrollHeight / 3) },
      { text: "🧠 Lire le Blog", action: () => (window.location = "blog/post1.html") }
    ]
  },
  de: {
    hi: "👋 Hallo! Ich bin Cali, dein OfficeCalin25-Assistent.",
    help: "Wie kann ich dir heute helfen?",
    options: [
      { text: "💬 Chat auf WhatsApp", action: () => window.open("https://wa.me/41793851506") },
      { text: "📧 E-Mail senden", action: () => (window.location = "mailto:officecalin25@gmail.com") },
      { text: "🌐 Pakete ansehen", action: () => window.scrollTo(0, document.body.scrollHeight / 3) },
      { text: "🧠 Blog lesen", action: () => (window.location = "blog/post1.html") }
    ]
  }
};

/* ===== AUTO-OPEN CALI AFTER 3 SECONDS ===== */
setTimeout(() => {
  caliWindow.classList.add("open");
  showMessage(messages[language].hi);
  setTimeout(() => showMessage(messages[language].help), 1500);
  setTimeout(() => showOptions(messages[language].options), 3000);
}, 3000);
