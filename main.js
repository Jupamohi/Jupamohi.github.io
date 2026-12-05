// Tema, foco y movimiento. El resto de la interacción del anillo vive en CSS con :has().
(function () {
  var root = document.documentElement;
  var select = document.getElementById("tema");
  var metaScheme = document.querySelector('meta[name="color-scheme"]');
  var metaColor = document.querySelector('meta[name="theme-color"]');
  var darkQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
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

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    var packet = document.querySelector(".ring__packet");
    if (packet) packet.remove();
  }
})();
