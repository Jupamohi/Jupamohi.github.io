// Tema, navegación de una sola página, entradas y progreso del hilo.
(function () {
  var root = document.documentElement;
  var select = document.getElementById("tema");
  var metaScheme = document.querySelector('meta[name="color-scheme"]');
  var metaColor = document.querySelector('meta[name="theme-color"]');
  var darkQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var reduceQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var KEY = "tema";
  var stored = null;

  try {
    stored = localStorage.getItem(KEY);
  } catch (error) {
    stored = null;
  }

  var value = stored === "light" || stored === "dark" ? stored : "system";

  function effectiveTheme(theme) {
    if (theme === "light" || theme === "dark") return theme;
    return darkQuery && darkQuery.matches ? "dark" : "light";
  }

  function apply(theme) {
    if (theme === "light" || theme === "dark") {
      root.setAttribute("data-theme", theme);
    } else {
      root.removeAttribute("data-theme");
    }

    if (select) select.value = theme;

    if (metaScheme) {
      metaScheme.setAttribute("content", theme === "system" ? "light dark" : theme);
    }

    if (metaColor) {
      metaColor.setAttribute("content", effectiveTheme(theme) === "dark" ? "#041214" : "#00353a");
    }
  }

  if (select) {
    var control = select.closest(".theme");
    if (control) control.hidden = false;

    apply(value);

    select.addEventListener("change", function () {
      var next = select.value === "light" || select.value === "dark" ? select.value : "system";
      apply(next);
      try {
        localStorage.setItem(KEY, next);
      } catch (error) {
        // Sin almacenamiento, el tema sigue funcionando durante la sesión.
      }
    });

    if (darkQuery) {
      var onSystemChange = function () {
        if (!root.hasAttribute("data-theme")) apply("system");
      };
      if (darkQuery.addEventListener) darkQuery.addEventListener("change", onSystemChange);
      else if (darkQuery.addListener) darkQuery.addListener(onSystemChange);
    }
  } else {
    apply(value);
  }

  // Altura real de la cabecera para compensar el scroll y la portada.
  var header = document.querySelector(".site-header");
  function setHeaderHeight() {
    if (!header) return;
    root.style.setProperty("--header-h", header.offsetHeight + "px");
  }
  setHeaderHeight();
  if (header && "ResizeObserver" in window) {
    new ResizeObserver(setHeaderHeight).observe(header);
  } else {
    window.addEventListener("resize", setHeaderHeight);
  }

  // Con teclado, los saltos de foco y de ancla son instantáneos.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Tab" || event.key === "Shift") {
      root.classList.add("is-keyboard");
    }
  }, true);
  document.addEventListener("pointerdown", function () {
    root.classList.remove("is-keyboard");
  }, true);

  // Entradas: IntersectionObserver solo cuando no hay view timeline.
  if (root.classList.contains("io-reveal") && "IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    document.querySelectorAll(".reveal").forEach(function (el) {
      revealObserver.observe(el);
    });

    if (reduceQuery) {
      var onReduce = function () {
        if (!reduceQuery.matches) return;
        root.classList.remove("io-reveal");
        document.querySelectorAll(".reveal").forEach(function (el) {
          el.classList.add("is-visible");
        });
        revealObserver.disconnect();
      };
      if (reduceQuery.addEventListener) reduceQuery.addEventListener("change", onReduce);
      else if (reduceQuery.addListener) reduceQuery.addListener(onReduce);
    }
  }

  // Navegación de una sola página: sección visible, hash sin historial.
  var spySections = Array.prototype.slice.call(document.querySelectorAll("[data-spy]"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav-link]"));
  var projectLinks = Array.prototype.slice.call(document.querySelectorAll("a[data-project]"));
  var thread = document.querySelector(".thread");
  var currentId = null;

  function setCurrent(el) {
    if (!el || !el.id) return;
    var id = el.id;
    if (id === currentId) return;
    currentId = id;

    spySections.forEach(function (section) {
      section.classList.toggle("is-current", section === el);
    });

    var navKey = el.getAttribute("data-nav") || id;
    navLinks.forEach(function (link) {
      if (link.getAttribute("data-nav-link") === navKey) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    var projectKey = el.getAttribute("data-project");
    projectLinks.forEach(function (link) {
      if (projectKey && link.getAttribute("data-project") === projectKey) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    try {
      var nextUrl = id === "inicio" ? location.pathname + location.search : "#" + id;
      history.replaceState(null, "", nextUrl);
    } catch (error) {
      // file:// o historial restringido.
    }

    if (thread) thread.classList.toggle("is-visible", id !== "inicio");
  }

  function byScroll() {
    // La sección que ocupa la línea del 60% de la pantalla es la actual.
    var line = window.innerHeight * 0.6;
    var best = null;
    spySections.forEach(function (el) {
      if (el.getBoundingClientRect().top <= line) best = el;
    });
    if (best) setCurrent(best);
  }

  if (spySections.length) {
    if ("IntersectionObserver" in window) {
      var spyObserver = new IntersectionObserver(function () {
        byScroll();
      }, {
        threshold: [0, 0.05, 0.15, 0.3, 0.5, 0.75, 1],
        rootMargin: "-35% 0px -35% 0px"
      });

      spySections.forEach(function (section) {
        spyObserver.observe(section);
      });

      // Si el navegador restaura una posición, el observer avisa. El scroll
      // normal no necesita listener.
      window.addEventListener("load", byScroll, { once: true });
      window.addEventListener("resize", byScroll);
    } else {
      var ticking = false;
      window.addEventListener("scroll", function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
          byScroll();
          ticking = false;
        });
      }, { passive: true });
      byScroll();
    }
  }

  // Progreso del hilo con scroll() o con un respaldo de scroll.
  var supportsScrollTimeline = window.CSS && CSS.supports && CSS.supports("animation-timeline: scroll()");
  if (thread && !supportsScrollTimeline) {
    thread.classList.add("thread--fallback");
    var progressTicking = false;

    var updateProgress = function () {
      var max = root.scrollHeight - window.innerHeight;
      var progress = max > 0 ? window.scrollY / max : 0;
      progress = Math.max(0, Math.min(1, progress));
      root.style.setProperty("--scroll-progress", progress.toFixed(4));
    };

    var requestProgress = function () {
      if (progressTicking) return;
      progressTicking = true;
      requestAnimationFrame(function () {
        updateProgress();
        progressTicking = false;
      });
    };

    window.addEventListener("scroll", requestProgress, { passive: true });
    window.addEventListener("resize", requestProgress);
    updateProgress();
  }

  var reduce = reduceQuery && reduceQuery.matches;
  if (reduce) {
    var packet = document.querySelector(".ring__packet");
    if (packet) packet.remove();
  }
})();
