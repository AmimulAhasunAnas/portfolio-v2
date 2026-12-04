/* Clickjacking defense-in-depth.
   GitHub Pages cannot send X-Frame-Options or a frame-ancestors header,
   and frame-ancestors is ignored in meta CSP. If this page is framed by
   another origin: hide immediately, try to break out to the top window,
   and if breakout is blocked (sandboxed iframe, data: embedder), leave a
   plain notice instead of clickjackable content. A header-capable host
   remains the complete fix. */
(function () {
  if (window.top === window.self) return;
  document.documentElement.style.display = "none";
  try {
    window.top.location.href = window.self.location.href;
  } catch (e) {
    /* breakout blocked; notice below replaces the page */
  }
  window.addEventListener("DOMContentLoaded", function () {
    if (window.top === window.self) return;
    document.body.innerHTML =
      '<p style="font-family:monospace;padding:24px;color:#f9f9f9;background:#131315">' +
      "This page cannot be embedded. Open it directly: " +
      '<a href="' + window.self.location.href + '" target="_top" rel="noreferrer" style="color:#ff3b1d">' +
      "amimulahasunanas.github.io/portfolio-v2</a></p>";
    document.documentElement.style.display = "";
  });
})();
