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
    localStorage.removeItem(IMAGE_STORE_KEY);
    showDashboard();
    status.textContent = "Demo content restored.";
  });
  const IMAGE_STORE_KEY = "curanestImageOverrides";
  const imageFrame = document.getElementById("imagePreviewFrame");
  const imageList = document.getElementById("imageManagerList");
  const imageStatus = document.getElementById("imageStatus");
  function getImageOverrides() {
    try { return JSON.parse(localStorage.getItem(IMAGE_STORE_KEY) || "{}"); }
    catch { return {}; }
  }
  function applyImageOverrides() {
    const overrides = getImageOverrides();
    const doc = imageFrame.contentDocument;
    if (!doc) return;
    [...doc.images].forEach((img, index) => {
      const item = overrides[String(index)];
      img.style.display = item && item.hidden ? "none" : "";
      if (item && item.src) img.src = item.src;
    });
  }
  function renderImageManager() {
    const doc = imageFrame.contentDocument;
    if (!doc || !doc.images.length) {
      imageList.innerHTML = '<p class="muted">No homepage images were found. Reload the preview to try again.</p>';
      return;
    }
    const overrides = getImageOverrides();
    imageList.replaceChildren();
    [...doc.images].forEach((img, index) => {
      const original = img.dataset.originalSrc || img.getAttribute("src") || img.src;
      const current = overrides[String(index)];
      const card = document.createElement("article");
      card.className = "image-manager-card";
      const preview = document.createElement("img");
      preview.className = "image-manager-thumb";
      preview.src = current && current.src ? current.src : original;
      preview.alt = img.alt || "Homepage image " + (index + 1);
      const details = document.createElement("div");
      details.className = "image-manager-details";
      const title = document.createElement("b");
      title.textContent = "Image " + (index + 1) + (img.alt ? " — " + img.alt : "");
      const source = document.createElement("small");
      source.textContent = original;
      const url = document.createElement("input");
      url.type = "url"; url.placeholder = "Paste replacement image URL"; url.setAttribute("aria-label", "Replacement URL for image " + (index + 1));
      const upload = document.createElement("input");
      upload.type = "file"; upload.accept = "image/*"; upload.setAttribute("aria-label", "Upload replacement for image " + (index + 1));
      const save = document.createElement("button");
      save.type = "button"; save.className = "btn gold"; save.textContent = "Replace image";
      save.addEventListener("click", async () => {
        let replacement = url.value.trim();
        if (upload.files && upload.files[0]) {
          const file = upload.files[0];
          if (!file.type.startsWith("image/")) { imageStatus.textContent = "Please choose an image file."; return; }
          if (file.size > 1500000) { imageStatus.textContent = "Please use an image smaller than 1.5 MB for browser storage."; return; }
          replacement = await new Promise((resolve, reject) => {
            const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsDataURL(file);
          });
        }
        if (!replacement) { imageStatus.textContent = "Paste an image URL or choose an image file."; return; }
        try { new URL(replacement, location.href); } catch { imageStatus.textContent = "Enter a valid image URL."; return; }
        const next = getImageOverrides(); next[String(index)] = { src: replacement, hidden: false };
        localStorage.setItem(IMAGE_STORE_KEY, JSON.stringify(next));
        applyImageOverrides(); preview.src = replacement; imageStatus.textContent = "Image " + (index + 1) + " replaced in this browser.";
      });
      const hide = document.createElement("button");
      hide.type = "button"; hide.className = "btn ghost"; hide.textContent = current && current.hidden ? "Show image" : "Delete / hide";
      hide.addEventListener("click", () => {
        const next = getImageOverrides(); next[String(index)] = { ...(next[String(index)] || {}), hidden: !(next[String(index)] && next[String(index)].hidden) };
        localStorage.setItem(IMAGE_STORE_KEY, JSON.stringify(next)); applyImageOverrides();
        hide.textContent = next[String(index)].hidden ? "Show image" : "Delete / hide";
        imageStatus.textContent = next[String(index)].hidden ? "Image " + (index + 1) + " hidden in this browser." : "Image " + (index + 1) + " shown again.";
      });
      const restore = document.createElement("button");
      restore.type = "button"; restore.className = "btn ghost"; restore.textContent = "Restore original";
      restore.addEventListener("click", () => {
        const next = getImageOverrides(); delete next[String(index)]; localStorage.setItem(IMAGE_STORE_KEY, JSON.stringify(next));
        applyImageOverrides(); preview.src = original; imageStatus.textContent = "Original image " + (index + 1) + " restored.";
      });
      details.append(title, source, url, upload, save, hide, restore);
      card.append(preview, details); imageList.append(card);
    });
  }
  imageFrame.addEventListener("load", () => { applyImageOverrides(); renderImageManager(); });
  document.getElementById("logout").addEventListener("click", logout);
  if (sessionStorage.getItem(SESSION_KEY) === "1") showDashboard();
})();