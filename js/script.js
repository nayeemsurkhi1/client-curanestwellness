(() => {
  const STORE_KEY = "curanestSiteContent";
  const defaults = {
    heroEyebrow: "Heal • Balance • Transform",
    heroTitle: "Reverse Lifestyle Diseases",
    heroAccent: "Naturally With Holistic Care",
    heroDescription: "Explore a personalized wellness journey through acupuncture, nutrition, hijama, acupressure and holistic lifestyle guidance at CURANEST Holistic Health Hub.",
    aboutTitle: "True healing begins when body, mind & energy are treated together",
    aboutDescription: "At CURANEST, we believe wellbeing is supported when the body, mind, emotions and everyday habits are considered together. Founded by Aafreen Jahan — Acupuncturist & Nutritionist — CURANEST offers holistic therapies, nutrition guidance and lifestyle support.",
    phone: "+91 90360 93733",
    email: "curanestholistic@gmail.com",
    location: "In-Clinic • Bangalore",
    seoTitle: "CURANEST | Holistic Health Hub in Bangalore",
    seoDescription: "Explore acupuncture, hijama, nutrition and holistic wellness guidance at CURANEST Holistic Health Hub, Bangalore.",
    service1Title: "Acupuncture Therapy",
    service1Description: "Learn about acupuncture and discuss whether it may be suitable for your needs.",
    service2Title: "Hijama / Cupping",
    service2Description: "Explore traditional cupping practice, including safety and suitability considerations.",
    service3Title: "Nutrition Guidance",
    service3Description: "Personalized nutrition and everyday food guidance aligned with your goals.",
    service4Title: "Acupressure",
    service4Description: "Learn about pressure-point practices and discuss appropriate use with a practitioner.",
    service5Title: "Emotional Wellness Support",
    service5Description: "Supportive conversations and lifestyle practices for stress and emotional wellbeing.",
    service6Title: "Moxa Therapy",
    service6Description: "Discuss traditional moxibustion and important precautions before considering treatment."
  };
  const readContent = () => {
    try { return { ...defaults, ...JSON.parse(localStorage.getItem(STORE_KEY) || "{}") }; }
    catch { return defaults; }
  };
  const applyContent = () => {
    const content = readContent();
    document.querySelectorAll("[data-content]").forEach((node) => {
      const key = node.dataset.content;
      if (content[key] !== undefined) node.textContent = content[key];
    });
    document.querySelectorAll("[data-contact-phone]").forEach((node) => {
      node.textContent = content.phone;
      if (node.tagName === "A") node.href = "tel:" + content.phone.replace(/[^+0-9]/g, "");
    });
    document.querySelectorAll("[data-contact-email]").forEach((node) => {
      node.textContent = content.email;
      if (node.tagName === "A") node.href = "mailto:" + content.email;
    });
    document.querySelectorAll("[data-contact-location]").forEach((node) => node.textContent = content.location);
    document.title = content.seoTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = content.seoDescription;
  };
  applyContent();
  window.addEventListener("storage", (event) => { if (event.key === STORE_KEY) applyContent(); });

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
  }

  document.querySelectorAll(".filter").forEach((button) => button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    const category = button.dataset.filter;
    document.querySelectorAll(".service-card").forEach((card) => {
      card.hidden = category !== "all" && card.dataset.category !== category;
    });
  }));

  const track = document.getElementById("testimonialTrack");
  const dots = document.getElementById("sliderDots");
  if (track && dots) {
    const cards = [...track.children];
    let slide = 0;
    cards.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", "Show testimonial " + (index + 1));
      dot.addEventListener("click", () => go(index));
      dots.append(dot);
    });
    function go(index) {
      slide = (index + cards.length) % cards.length;
      track.scrollTo({ left: cards[slide].offsetLeft - track.offsetLeft, behavior: "smooth" });
      [...dots.children].forEach((dot, i) => dot.classList.toggle("active", i === slide));
    }
    document.querySelector(".prev")?.addEventListener("click", () => go(slide - 1));
    document.querySelector(".next")?.addEventListener("click", () => go(slide + 1));
    go(0);
  }

  const form = document.getElementById("consultForm");
  if (form) form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form).entries());
    const message = [
      "Hello CURANEST Team 🌿 I would like to enquire about a consultation.",
      "Name: " + data.name,
      "Phone: " + data.phone,
      "City: " + data.city,
      "Email: " + data.email,
      "Health concern: " + data.concern,
      "Preference: " + data.preference
    ].join("\n");
    const url = "https://wa.me/919036093733?text=" + encodeURIComponent(message);
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) window.location.href = url;
  });
})();