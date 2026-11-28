(() => {
  const KEY = "curanestImageOverrides";
  function apply() {
    let overrides = {};
    try { overrides = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return; }
    document.querySelectorAll("img").forEach((img, index) => {
      if (!img.dataset.originalSrc) img.dataset.originalSrc = img.getAttribute("src") || img.src;
      const item = overrides[String(index)];
      if (!item) return;
      if (item.src) img.src = item.src;
      if (item.hidden) img.style.display = "none";
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", apply, { once: true });
  } else {
    apply();
  }
})();