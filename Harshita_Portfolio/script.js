document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const themeButton = document.getElementById("themeBtn");
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "dark") body.classList.add("dark");

  if (themeButton) {
    const updateThemeLabel = () => {
      themeButton.textContent = body.classList.contains("dark") ? "☀ Light" : "☾ Dark";
    };
    updateThemeLabel();
    themeButton.addEventListener("click", () => {
      body.classList.toggle("dark");
      localStorage.setItem("portfolio-theme", body.classList.contains("dark") ? "dark" : "light");
      updateThemeLabel();
    });
  }

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("cname").value.trim();
      const email = document.getElementById("cemail").value.trim();
      const message = document.getElementById("cmsg").value.trim();
      const result = document.getElementById("cresult");
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !validEmail || !message) {
        result.textContent = "Please enter your name, a valid email address and a message.";
        result.className = "form-result error";
        return;
      }

      const subject = encodeURIComponent("Portfolio enquiry from " + name);
      const bodyText = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);
      result.textContent = "Opening your email app…";
      result.className = "form-result success";
      window.location.href = "mailto:hagargiharshita@gmail.com?subject=" + subject + "&body=" + bodyText;
    });
  }
});
