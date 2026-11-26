document.addEventListener("DOMContentLoaded", function () {

  const menuBtn = document.getElementById("menuBtn");
  const navList = document.getElementById("navList");
  menuBtn.addEventListener("click", function () {
    navList.classList.toggle("open");
  });
  navList.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navList.classList.remove("open");
    });
  });

  const themeBtn = document.getElementById("themeBtn");
  function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    themeBtn.innerHTML = dark ? "&#9728;" : "&#9790;";
  }
  let savedDark = false;
  try { savedDark = localStorage.getItem("theme") === "dark"; } catch (e) {}
  applyTheme(savedDark);
  themeBtn.addEventListener("click", function () {
    const dark = !document.body.classList.contains("dark");
    applyTheme(dark);
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
  });

  const roles = ["IT Student", "Web Developer", "Problem Solver", "Lifelong Learner"];
  const typedText = document.getElementById("typedText");
  let roleIndex = 0, charIndex = 0, deleting = false;
  function type() {
    const word = roles[roleIndex];
    typedText.textContent = word.substring(0, charIndex);
    if (!deleting && charIndex < word.length) {
      charIndex++;
      setTimeout(type, 110);
    } else if (!deleting) {
      deleting = true;
      setTimeout(type, 1400);
    } else if (charIndex > 0) {
      charIndex--;
      setTimeout(type, 60);
    } else {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(type, 300);
    }
  }
  type();

  function showPhoto(input) {
    const file = input.files[0];
    if (!file || !file.type.startsWith("image/")) return;
    const slot = input.closest(".photo-slot");
    const img = slot.querySelector("img");
    const hint = slot.querySelector("span");
    const reader = new FileReader();
    reader.onload = function (e) {
      img.src = e.target.result;
      img.hidden = false;
      hint.hidden = true;
    };
    reader.readAsDataURL(file);
  }
  document.querySelectorAll(".photo-slot input").forEach(function (input) {
    input.addEventListener("change", function () { showPhoto(input); });
  });

  const filterButtons = document.querySelectorAll(".filter-btn");
  const projects = document.querySelectorAll(".project");
  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      const chosen = btn.dataset.filter;
      projects.forEach(function (p) {
        const show = chosen === "all" || p.dataset.category === chosen;
        p.style.display = show ? "" : "none";
      });
    });
  });

  document.querySelectorAll("section .container > *").forEach(function (el) {
    el.classList.add("reveal");
  });

  function countUp(el) {
    const target = Number(el.dataset.count);
    let current = 0;
    const timer = setInterval(function () {
      current++;
      el.textContent = current;
      if (current >= target) clearInterval(timer);
    }, 150);
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add("show");
      el.querySelectorAll(".fill").forEach(function (bar) {
        bar.style.width = bar.dataset.level + "%";
      });
      el.querySelectorAll("[data-count]").forEach(countUp);
      observer.unobserve(el);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(function (el) { observer.observe(el); });

  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll("#navList a");
  function highlightNav() {
    let current = "home";
    sections.forEach(function (section) {
      if (window.scrollY >= section.offsetTop - 120) current = section.id;
    });
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  }
  window.addEventListener("scroll", highlightNav);
  highlightNav();

  document.getElementById("year").textContent = new Date().getFullYear();

  const form = document.getElementById("contactForm");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    let valid = true;

    function setError(field, text) {
      document.getElementById(field.id + "Error").textContent = text;
      if (text) valid = false;
    }

    setError(name, name.value.trim().length < 2 ? "Please enter your name (at least 2 characters)." : "");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setError(email, !emailPattern.test(email.value.trim()) ? "Please enter a valid email address." : "");
    setError(message, message.value.trim().length < 10 ? "Message must be at least 10 characters." : "");

    const success = document.getElementById("successMsg");
    if (valid) {
      success.style.display = "block";
      success.textContent = "Thank you, " + name.value.trim() + "! Your message has been received.";
      form.reset();
    } else {
      success.style.display = "none";
    }
  });
});