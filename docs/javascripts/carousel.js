// Adds previous/next arrow buttons to every .carousel on the page.
(function () {
  function setup() {
    document.querySelectorAll(".carousel").forEach(function (track) {
      if (track.parentElement.classList.contains("carousel-wrap")) return;

      var wrap = document.createElement("div");
      wrap.className = "carousel-wrap";
      if (track.classList.contains("carousel-portrait")) {
        wrap.classList.add("carousel-wrap-portrait");
      }
      track.parentNode.insertBefore(wrap, track);
      wrap.appendChild(track);

      function button(label, cls, dir) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "carousel-btn " + cls;
        b.setAttribute("aria-label", label);
        b.textContent = dir < 0 ? "‹" : "›";
        b.addEventListener("click", function () {
          track.scrollBy({ left: dir * track.clientWidth, behavior: "smooth" });
        });
        wrap.appendChild(b);
        return b;
      }

      var prev = button("Previous", "carousel-prev", -1);
      var next = button("Next", "carousel-next", 1);

      function update() {
        // Dim (but never block) the arrow that has nowhere left to go.
        prev.classList.toggle("is-off", track.scrollLeft <= 2);
        next.classList.toggle(
          "is-off",
          track.scrollLeft + track.clientWidth >= track.scrollWidth - 2
        );
      }
      track.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      update();
    });
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(setup); // Material theme: also runs after instant navigation
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setup);
  } else {
    setup();
  }
})();
