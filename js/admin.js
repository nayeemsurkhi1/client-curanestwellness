(() => {
  const STORE_KEY = "curanestSiteContent";
  const SESSION_KEY = "curanestDemoAdmin";
  const DEMO_USER = "admin";
  const DEMO_PASSWORD = "CuraNest@2026"; // Demo-only credential; not secure authentication.
  const fields = ["heroEyebrow","heroTitle","heroAccent","heroDescription","aboutTitle","aboutDescription","phone","email","location","seoTitle","seoDescription","service1Title","service1Description","service2Title","service2Description","service3Title","service3Description","service4Title","service4Description","service5Title","service5Description","service6Title","service6Description"];
  const defaults = {
    heroEyebrow:"Heal • Balance • Transform",
    heroTitle:"Reverse Lifestyle Diseases",
    heroAccent:"Naturally With Holistic Care",
    heroDescription:"Explore a personalized wellness journey through acupuncture, nutrition, hijama, acupressure and holistic lifestyle guidance at CURANEST Holistic Health Hub.",
    aboutTitle:"True healing begins when body, mind & energy are treated together",
    aboutDescription:"At CURANEST, we believe wellbeing is supported when the body, mind, emotions and everyday habits are considered together. Founded by Aafreen Jahan — Acupuncturist & Nutritionist — CURANEST offers holistic therapies, nutrition guidance and lifestyle support.",
    phone:"+91 90360 93733",email:"curanestholistic@gmail.com",location:"In-Clinic • Bangalore",
    seoTitle:"CURANEST | Holistic Health Hub in Bangalore",
    seoDescription:"Explore acupuncture, hijama, nutrition and holistic wellness guidance at CURANEST Holistic Health Hub, Bangalore.",
    service1Title:"Acupuncture Therapy",
    service1Description:"Learn about acupuncture and discuss whether it may be suitable for your needs.",
    service2Title:"Hijama / Cupping",
    service2Description:"Explore traditional cupping practice, including safety and suitability considerations.",
    service3Title:"Nutrition Guidance",
    service3Description:"Personalized nutrition and everyday food guidance aligned with your goals.",
    service4Title:"Acupressure",
    service4Description:"Learn about pressure-point practices and discuss appropriate use with a practitioner.",
    service5Title:"Emotional Wellness Support",
    service5Description:"Supportive conversations and lifestyle practices for stress and emotional wellbeing.",
    service6Title:"Moxa Therapy",
    service6Description:"Discuss traditional moxibustion and important precautions before considering treatment."
  };
  const loginView = document.getElementById("loginView");
  const dashboard = document.getElementById("dashboard");
  const loginForm = document.getElementById("loginForm");
  const error = document.getElementById("loginError");
  const form = document.getElementById("contentForm");
  const status = document.getElementById("saveStatus");
  function read() {
    try { return { ...defaults, ...JSON.parse(localStorage.getItem(STORE_KEY) || "{}") }; }
    catch { return defaults; }
  }
  function showDashboard() {
    loginView.style.display = "none";
    dashboard.style.display = "block";
    const content = read();
    fields.forEach((key) => { const input = form.elements.namedItem(key); if (input) input.value = content[key] || ""; });
  }
  function logout() {
    sessionStorage.removeItem(SESSION_KEY);
    dashboard.style.display = "none";
    loginView.style.display = "block";
  }
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const username = loginForm.elements.username.value.trim();
    const password = loginForm.elements.password.value;
    if (username === DEMO_USER && password === DEMO_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, "1");
      error.textContent = "";
      showDashboard();
    } else error.textContent = "Login details do not match the demo account.";
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const content = {};
    fields.forEach((key) => { content[key] = String(form.elements.namedItem(key).value || "").trim(); });
    localStorage.setItem(STORE_KEY, JSON.stringify(content));
    status.textContent = "Saved in this browser. Open the website in this same browser to preview the changes.";
  });
  document.getElementById("resetContent").addEventListener("click", () => {
    if (!confirm("Reset the website content to the original demo text?")) return;
    localStorage.removeItem(STORE_KEY);
    showDashboard();
    status.textContent = "Demo content restored.";
  });
  document.getElementById("logout").addEventListener("click", logout);
  if (sessionStorage.getItem(SESSION_KEY) === "1") showDashboard();
})();