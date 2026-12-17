const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

if (menuBtn && nav) {
  let lockedScrollY = 0;

  document.addEventListener("touchmove", (event) => {
    if (
      document.body.classList.contains("menu-open") &&
      !nav.contains(event.target)
    ) {
      event.preventDefault();
    }
  }, { passive: false });

  const closeMenu = () => {
    nav.classList.remove("open");
    document.body.classList.remove("menu-open");
    document.body.style.top = "";
    menuBtn.textContent = "☰";
    menuBtn.setAttribute("aria-expanded", "false");
    window.scrollTo(0, lockedScrollY);
  };

  menuBtn.addEventListener("click", () => {
    const isOpen = !nav.classList.contains("open");

    if (isOpen) {
      lockedScrollY = window.scrollY;
      document.body.style.top = `-${lockedScrollY}px`;
      document.body.classList.add("menu-open");
      nav.classList.add("open");
    } else {
      closeMenu();
    }

    menuBtn.textContent = isOpen ? "✕" : "☰";
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll("#nav a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });
} else {
  console.error("Nova menu: button or navigation element missing.");
}

document.getElementById("year").textContent = new Date().getFullYear();

emailjs.init({
  publicKey: "jBURB2O5ct9eytQ5c"
});

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const service = document.getElementById("service").value;
  const budget = document.getElementById("budget").value;
  const message = document.getElementById("message").value.trim();
  const status = document.getElementById("formStatus");
  const submitButton = contactForm.querySelector('button[type="submit"]');

  if (!name || !email || !service || !budget || !message) {
    status.textContent = "Please complete all fields.";
    return;
  }

  status.textContent = "Sending your message...";
  submitButton.disabled = true;

  try {
    await emailjs.send(
      "nova_business_gmail",
      "template_lktl821",
      {
        name,
        email,
        title: "New Project Enquiry - Nova Business",
        service,
        budget,
        message
      }
    );

    status.textContent = "Thank you! Your message has been sent successfully.";
    contactForm.reset();

  } catch (error) {
    console.error("EmailJS Error:", error);
    status.textContent = "Message could not be sent. Please try again.";
  } finally {
    submitButton.disabled = false;
  }
});

// NOVA DESKTOP DASHBOARD DROPDOWN
(() => {
  const button = document.getElementById("desktopDashboardBtn");
  const nav = document.getElementById("nav");

  if (!button || !nav) return;

  const closeDesktopDropdown = () => {
    nav.classList.remove("desktop-open");
    button.setAttribute("aria-expanded", "false");
  };

  button.addEventListener("click", (event) => {
    event.stopPropagation();

    const isOpen = nav.classList.contains("desktop-open");

    if (isOpen) {
      closeDesktopDropdown();
    } else {
      nav.classList.add("desktop-dropdown", "desktop-open");
      button.setAttribute("aria-expanded", "true");
    }
  });

  document.addEventListener("click", (event) => {
    if (
      !nav.contains(event.target) &&
      !button.contains(event.target)
    ) {
      closeDesktopDropdown();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeDesktopDropdown();
    }
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeDesktopDropdown);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth <= 800) {
      closeDesktopDropdown();
      nav.classList.remove("desktop-dropdown");
    }
  });
})();

