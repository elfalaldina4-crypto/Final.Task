const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeBox = document.getElementById("welcomeBox");
const themeBtn = document.getElementById("themeBtn");
const toggleDetailsBtn = document.getElementById("toggleDetailsBtn");
const featuresSection = document.getElementById("featuresSection");

welcomeBtn.addEventListener("click", () => {
  const message = "أهلاً بكِ في صفحة البحث عن التخزين السحابي (Google Drive) — إعداد: دينا السيد الفلال.";
  welcomeBox.textContent = message;
  alert(message);
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("alt-theme");
});

toggleDetailsBtn.addEventListener("click", () => {
  featuresSection.classList.toggle("hidden");
});
