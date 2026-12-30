/* Konawiri Digital: Beispiel-Rundgang erst auf Klick laden. Ohne JavaScript öffnet der Link die volle Ansicht. */
(function () {
  "use strict";
  document.querySelectorAll(".tour").forEach(function (box) {
    var start = box.querySelector(".tour__start");
    if (!start) return;
    start.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      var f = document.createElement("iframe");
      f.src = start.getAttribute("href");
      f.title = "3D-Rundgang durch das Beispielhaus";
      f.setAttribute("allow", "fullscreen");
      f.addEventListener("load", function () { box.classList.add("is-ready"); f.focus(); });
      box.classList.add("is-loading");
      box.querySelector(".tour__status").textContent = "Rundgang wird geladen …";
      box.appendChild(f);
      /* WhatsApp-Knopf am Handy ausblenden, solange der laufende Rundgang im Bild ist */
      if ("IntersectionObserver" in window) new IntersectionObserver(function (en) {
        document.body.classList.toggle("tour-an", en[0].intersectionRatio > 0.4);
      }, { threshold: [0, 0.4, 1] }).observe(box);
    });
  });
})();
