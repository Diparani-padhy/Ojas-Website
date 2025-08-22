// ===== 1. Highlight Active Navbar Link =====
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop();
  document.querySelectorAll(".nav-links a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

  // ===== 2. Hamburger Menu Toggle =====
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }

  // ===== 3. Career Page - Apply Form (Frontend Only Success) =====
const careerForm = document.getElementById("careerForm");
if (careerForm) {
  careerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Here you could add basic validation if needed
    alert("✅ Application submitted successfully!");
    careerForm.reset();
  });
}

  // ===== 4. Contact Page - Form Validation =====
  const contactForm = document.querySelector(".contact-form form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = this.querySelector("[name='name']").value.trim();
      const email = this.querySelector("[name='email']").value.trim();
      const message = this.querySelector("[name='message']").value.trim();

      if (!name || !email || !message) {
        alert("⚠ Please fill out all fields.");
        return;
      }

      alert("📨 Message sent successfully!");
      this.reset();
    });
  }

  // ===== 5. Team Page - Click Popup =====
  document.querySelectorAll(".team-card").forEach(card => {
    card.addEventListener("click", () => {
      const name = card.querySelector("h3").innerText;
      const role = card.querySelector("p").innerText;
      alert(`👤 ${name} — ${role}`);
    });
  });

  // ===== 6. Particles.js Background on Home Page =====
  if (document.querySelector("#particles-js")) {
    // Make sure you have included particles.js via <script src="particles.min.js"></script>
    particlesJS.load('particles-js', 'particles-config.json', function() {
      console.log("Particles.js config loaded");
    });
  }
});

