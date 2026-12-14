// Script tương tác cho Website cá nhân - Nguyễn Văn Đức
document.addEventListener("DOMContentLoaded", () => {
  const themeBtn = document.getElementById("themeBtn");
  const savedTheme = localStorage.getItem("duc_theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    if (themeBtn) themeBtn.textContent = "☀️";
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      const isDark = document.body.classList.contains("dark");
      themeBtn.textContent = isDark ? "☀️" : "🌙";
      localStorage.setItem("duc_theme", isDark ? "dark" : "light");
    });
  }

  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const typingEl = document.getElementById("typing");
  if (typingEl) {
    const words = (typingEl.dataset.words || "").split("|");
    let wordIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function typeLoop() {
      const current = words[wordIdx] || "";
      typingEl.textContent = deleting
        ? current.slice(0, --charIdx)
        : current.slice(0, ++charIdx);

      if (!deleting && charIdx === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1400);
        return;
      }
      if (deleting && charIdx === 0) {
        deleting = false;
        wordIdx = (wordIdx + 1) % words.length;
      }
      setTimeout(typeLoop, deleting ? 55 : 95);
    }
    typeLoop();
  }

  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 30));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = current;
      }
    }, 35);
  });

  const filterBtns = document.querySelectorAll(".filter-btn");
  const hobbyCards = document.querySelectorAll("[data-cat]");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      hobbyCards.forEach((card) => {
        card.style.display =
          filter === "all" || card.dataset.cat === filter ? "block" : "none";
      });
    });
  });

  document.querySelectorAll(".bar span[data-level]").forEach((bar) => {
    setTimeout(() => {
      bar.style.width = bar.dataset.level + "%";
    }, 200);
  });

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      const name = document.getElementById("name");
      const email = document.getElementById("email");
      const message = document.getElementById("message");
      const result = document.getElementById("formResult");

      document.querySelectorAll(".error").forEach((el) => (el.textContent = ""));

      if (!name.value.trim()) {
        name.nextElementSibling.textContent = "Vui lòng nhập họ và tên.";
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        email.nextElementSibling.textContent = "Email không hợp lệ.";
        valid = false;
      }
      if (message.value.trim().length < 10) {
        message.nextElementSibling.textContent = "Lời nhắn cần ít nhất 10 ký tự.";
        valid = false;
      }

      if (valid) {
        result.textContent =
          "Cảm ơn " + name.value.trim() + "! Tin nhắn của bạn đã được ghi nhận.";
        contactForm.reset();
      } else {
        result.textContent = "";
      }
    });
  }

  const toTop = document.getElementById("toTop");
  if (toTop) {
    window.addEventListener("scroll", () => {
      toTop.style.display = window.scrollY > 260 ? "inline-block" : "none";
    });
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
