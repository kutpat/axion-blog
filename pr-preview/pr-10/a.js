// Loads Umami only on the real blog. Previews, local builds and copies of the
// site never report into Axion's figures. No inline script: the CSP allows none.
(() => {
  const me = document.currentScript;
  const id = me?.dataset.websiteId;
  if (!id || window.location.hostname !== "blog.axioncrypto.net") return;
  const s = document.createElement("script");
  s.defer = true;
  s.src = "https://stats.axioncrypto.net/script.js";
  s.dataset.websiteId = id;
  s.dataset.domains = "blog.axioncrypto.net";
  document.head.appendChild(s);
})();
