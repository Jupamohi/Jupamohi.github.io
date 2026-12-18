// Tema, navegación de una sola página, entradas y progreso del hilo.
(function () {
  var root = document.documentElement;
  var select = document.getElementById("tema");
  var metaScheme = document.querySelector('meta[name="color-scheme"]');
  var metaColor = document.querySelector('meta[name="theme-color"]');
  var darkQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var motionOn = root.classList.contains("js-motion");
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
  // Marca cuando la página está arriba del todo (para ocultar la línea de la cabecera).
  function updateTop() {
    root.classList.toggle("is-top", window.scrollY < 8);
  }
  updateTop();
  window.addEventListener("scroll", updateTop, { passive: true });

  // Con teclado, los saltos de foco y de ancla son instantáneos.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Tab" || event.key === "Shift") {
      root.classList.add("is-keyboard");
    }
  }, true);
  document.addEventListener("pointerdown", function () {
    root.classList.remove("is-keyboard");
  }, true);

  // Entradas: IntersectionObserver (sin JS o reduced-motion: el contenido ya es visible).
  if (root.classList.contains("js-reveal") && "IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" });

    document.querySelectorAll(".reveal").forEach(function (el) {
      revealObserver.observe(el);
    });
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

    // Barra: estilo vidrio según el fondo de la sección activa.
    document.body.classList.toggle("nav-on-light", !!(el.classList && el.classList.contains("section--light")));
  }

  var scrollLockUntil = 0;
  var lockedId = null;

  function byScroll() {
    if (lockedId && Date.now() < scrollLockUntil) return;
    // La sección que ocupa la línea del 60% de la pantalla es la actual.
    var line = window.innerHeight * 0.6;
    var best = null;
    spySections.forEach(function (el) {
      if (el.getBoundingClientRect().top <= line) best = el;
    });
    // Si la última sección ya entró en la vista, es la actual.
    var last = spySections[spySections.length - 1];
    if (last && last.getBoundingClientRect().top <= window.innerHeight * 0.85) {
      best = last;
    }
    // Cerca del final del documento, prioriza la última sección.
    var maxScroll = root.scrollHeight - window.innerHeight;
    if (maxScroll > 0 && window.scrollY >= maxScroll - 120) {
      best = last;
    }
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

      window.addEventListener("load", byScroll, { once: true });
      window.addEventListener("resize", byScroll);
      byScroll();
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

    // Al hacer clic en un ancla interna, marca destino tras el scroll.
    document.addEventListener("click", function (event) {
      var link = event.target.closest ? event.target.closest('a[href^="#"]') : null;
      if (!link) return;
      var href = link.getAttribute("href");
      if (!href || href === "#") return;
      var id = href.slice(1);
      var target = document.getElementById(id);
      if (target && target.hasAttribute("data-spy")) {
        lockedId = id;
        scrollLockUntil = Date.now() + 800;
        setCurrent(target);
        window.setTimeout(function () { lockedId = null; byScroll(); }, 850);
      }
    });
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

  // Escala de piezas principales (0.88 -> 1) según el scroll.
  // view() es el camino principal; rAF es respaldo cuando no hay soporte.
  var scaleItems = Array.prototype.slice.call(document.querySelectorAll("[data-scroll-scale]"));
  var supportsViewTimeline = window.CSS && CSS.supports && CSS.supports("animation-timeline: view()");
  var canMotion = root.classList.contains("js-motion");
  if (canMotion && supportsViewTimeline) root.classList.add("js-scale");

  function updateScale() {
    var vh = window.innerHeight || 1;
    scaleItems.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      var start = vh * 0.92;
      var end = vh * 0.18;
      var p = (start - rect.top) / (start - end);
      if (p < 0) p = 0;
      if (p > 1) p = 1;
      // ease-out suave
      var e = 1 - Math.pow(1 - p, 3);
      var s = 0.88 + (0.12 * e);
      el.style.transform = "scale(" + s.toFixed(4) + ")";
    });
  }

  if (scaleItems.length && canMotion && !supportsViewTimeline) {
    var scaleTicking = false;

    var requestScale = function () {
      if (scaleTicking) return;
      if (typeof visibleScale !== "undefined" && visibleScale.length === 0) return;
      scaleTicking = true;
      requestAnimationFrame(function () {
        updateScale();
        scaleTicking = false;
      });
    };

    if ("IntersectionObserver" in window) {
      var visibleScale = [];
    var scaleObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var idx = visibleScale.indexOf(entry.target);
        if (entry.isIntersecting && idx === -1) visibleScale.push(entry.target);
        if (!entry.isIntersecting && idx !== -1) visibleScale.splice(idx, 1);
      });
      if (visibleScale.length > 0) {
        scaleItems.forEach(function (el) { el.style.willChange = "transform"; });
        requestScale();
      } else {
        scaleItems.forEach(function (el) { el.style.willChange = ""; });
      }
    }, { rootMargin: "10% 0px 10% 0px" });

      scaleItems.forEach(function (el) { scaleObserver.observe(el); });
      window.addEventListener("scroll", requestScale, { passive: true });
      window.addEventListener("resize", requestScale);
    } else {
      window.addEventListener("scroll", requestScale, { passive: true });
      window.addEventListener("resize", requestScale);
      requestScale();
    }
  } else if (scaleItems.length && !canMotion) {
    // reduced-motion: sin transform dinámico
    scaleItems.forEach(function (el) { el.style.transform = ""; });
  }

  // Videos cortos: arrancan al entrar, se pausan al salir (no en reduced-motion).
  var videos = Array.prototype.slice.call(document.querySelectorAll("video[data-autoplay]"));
  if (videos.length && !motionOn) videos.forEach(function (v) { v.controls = true; });
  if (videos.length && "IntersectionObserver" in window && motionOn) {
    var videoObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var v = entry.target;
        if (entry.isIntersecting) {
          var p = v.play();
          if (p && p.catch) p.catch(function () {});
        } else {
          try { v.pause(); } catch (e) {}
        }
      });
    }, { threshold: 0.2 });
    videos.forEach(function (v) { videoObserver.observe(v); });
  }

  // Nodos del anillo: se agrandan según la cercanía del puntero (solo ratón).
  var ring = document.querySelector(".ring");
  if (ring) {
    var nodes = Array.prototype.slice.call(ring.querySelectorAll(".ring__node"));
    var nodeData = nodes.map(function (node) {
      var box = node.getBBox ? node.getBBox() : { x: 0, y: 0, width: 0, height: 0 };
      return { el: node, cx: box.x + box.width / 2, cy: box.y + box.height / 2, scale: 1 };
    });
    var finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    var pointerActive = false;
    var raf = 0;

    function applyNodeScale(item, target) {
      item.scale = target;
      item.el.style.transform = "scale(" + target.toFixed(3) + ")";
    }

    function resetNodes() {
      nodeData.forEach(function (item) { applyNodeScale(item, 1); });
    }

    function updateNodes(clientX, clientY) {
      var pt = ring.createSVGPoint();
      pt.x = clientX;
      pt.y = clientY;
      var ctm = ring.getScreenCTM();
      if (!ctm) return;
      var local = pt.matrixTransform(ctm.inverse());
      var radius = 110;
      nodeData.forEach(function (item) {
        var dx = local.x - item.cx;
        var dy = local.y - item.cy;
        var dist = Math.sqrt(dx * dx + dy * dy);
        var t = dist / radius;
        var influence = t >= 1 ? 0 : (1 + Math.cos(Math.PI * t)) / 2; // curva coseno
        applyNodeScale(item, 1 + influence * 0.45);
      });
    }

    if (finePointer && motionOn) {
      ring.addEventListener("pointermove", function (event) {
        if (event.pointerType !== "mouse") return;
        pointerActive = true;
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          updateNodes(event.clientX, event.clientY);
        });
      });
      ring.addEventListener("pointerleave", function () { pointerActive = false; resetNodes(); });
      ring.addEventListener("pointerdown", function (event) {
        if (event.pointerType !== "mouse") { pointerActive = false; resetNodes(); }
      });
    }

    // Foco de teclado: agranda el nodo igual que la cercanía.
    if (motionOn) {
      ring.querySelectorAll("a[data-project]").forEach(function (link) {
        link.addEventListener("focusin", function () {
          var node = link.querySelector(".ring__node");
          nodeData.forEach(function (item) {
            applyNodeScale(item, item.el === node ? 1.45 : 1);
          });
        });
        link.addEventListener("focusout", function () {
          if (!pointerActive) resetNodes();
        });
      });
    }
  }

  // Interruptor de movimiento: guarda la elección y recarga para aplicarla.
  var motionBtn = document.getElementById("movimiento");
  if (motionBtn) {
    motionBtn.hidden = false;
    motionBtn.setAttribute("aria-pressed", motionOn ? "true" : "false");
    var source = root.getAttribute("data-motion-source");
    var label = motionBtn.querySelector(".motion-toggle__text");
    if (label) label.textContent = motionOn ? "Movimiento: sí" : "Movimiento: no";
    motionBtn.title = source === "sistema" && !motionOn
      ? "Tu sistema pide reducir el movimiento. Pulsa para activarlo en esta página."
      : "Activar o desactivar las animaciones de la página";
    motionBtn.addEventListener("click", function () {
      try { localStorage.setItem("movimiento", motionOn ? "off" : "on"); } catch (error) {}
      window.location.reload();
    });
  }

  // Aros orbitales: el punto dorado exterior gira sin parar; con el cursor (o el foco)
  // sobre un proyecto va hasta él y se queda; al soltar retoma la vuelta.
  var packet = document.querySelector(".ring__packet");
  var inner = document.querySelector(".ring__orbit--inner");
  var mapEl = document.querySelector(".map");
  if (packet && ring) {
    var CX = 320, CY = 260, R_OUT = 148, R_IN = 46;
    var angles = { copiloto: -90, "vt-lens": 0, nixos: 90, otros: 180 };
    var OUT_SPEED = 360 / 3.2;   // grados/s, la velocidad que ya tenía
    var IN_SPEED = 360 / 9;      // más lento que el exterior
    var angle = -90, innerAngle = -90, speed = OUT_SPEED, target = null;
    var last = 0, visible = true, rafId = 0;

    function place(el, a, r) {
      var rad = a * Math.PI / 180;
      el.setAttribute("cx", (CX + r * Math.cos(rad)).toFixed(2));
      el.setAttribute("cy", (CY + r * Math.sin(rad)).toFixed(2));
    }
    function wrap(a) { return ((a % 360) + 540) % 360 - 180; } // (-180, 180]

    function tick(now) {
      rafId = 0;
      var dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      if (target === null) {
        speed += (OUT_SPEED - speed) * Math.min(1, dt * 4); // retoma la vuelta con suavidad
        angle += speed * dt;
      } else {
        var d = wrap(target - angle);
        if (Math.abs(d) < 0.3) { angle = target; speed = 0; }
        else {
          var v = Math.max(40, Math.min(Math.abs(d) * 4, OUT_SPEED * 2.2));
          angle += Math.sign(d) * Math.min(Math.abs(d), v * dt);
          speed = 0;
        }
      }
      innerAngle += IN_SPEED * dt;
      place(packet, angle, R_OUT);
      if (inner) place(inner, innerAngle, R_IN);
      schedule();
    }
    function schedule() {
      if (!rafId && visible && document.visibilityState === "visible") rafId = requestAnimationFrame(tick);
    }

    function hold(key) {
      if (!(key in angles)) return;
      if (motionOn) { target = angles[key]; schedule(); }
      else { angle = angles[key]; place(packet, angle, R_OUT); }
    }
    function release() { if (motionOn) { target = null; schedule(); } }

    var triggers = document.querySelectorAll(".ring a[data-project], .map__list a[data-project]");
    triggers.forEach(function (a) {
      var key = a.getAttribute("data-project");
      a.addEventListener("pointerenter", function () { hold(key); });
      a.addEventListener("pointerleave", release);
      a.addEventListener("focus", function () { hold(key); });
      a.addEventListener("blur", release);
    });

    place(packet, angle, R_OUT);
    if (inner) place(inner, innerAngle, R_IN);
    if (motionOn) {
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (entries) {
          visible = entries[0].isIntersecting;
          if (visible) { last = 0; schedule(); }
        }).observe(ring);
      }
      document.addEventListener("visibilitychange", function () { last = 0; schedule(); });
      schedule();
    }
  }
})();
