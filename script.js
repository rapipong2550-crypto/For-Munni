const button = document.getElementById("openLetter");
const envelope = document.getElementById("envelope");
const letterSection = document.getElementById("letterSection");
const hint = document.getElementById("hint");

button.addEventListener("click", () => {
  const isOpen = envelope.classList.toggle("open");

  if (isOpen) {
    button.innerHTML = '<span>♡</span> อ่านจดหมายด้านล่าง <span class="arrow">↓</span>';
    hint.textContent = "มีข้อความเล็ก ๆ ที่ตั้งใจเขียนถึงเธอ";
    letterSection.classList.add("show");
    letterSection.setAttribute("aria-hidden", "false");

    window.setTimeout(() => {
      letterSection.classList.add("visible");
      letterSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  } else {
    button.innerHTML = '<span>✉</span> เปิดอ่านจดหมาย <span class="arrow">→</span>';
    hint.textContent = "ค่อย ๆ เปิดนะ ตั้งใจเขียนให้เลย";
    letterSection.classList.remove("visible");
    letterSection.setAttribute("aria-hidden", "true");
    window.setTimeout(() => letterSection.classList.remove("show"), 800);
  }
});
