(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
    nav.classList.toggle("is-open", open);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  var main = document.getElementById("main");
  var skip = document.querySelector(".skip-link");
  if (main) {
    main.setAttribute("tabindex", "-1");
  }
  if (skip && main) {
    skip.addEventListener("click", function () {
      main.focus();
    });
  }

  var path = window.location.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
  if (path.length > 1 && path.endsWith("/")) {
    path = path.slice(0, -1);
  }
  document.querySelectorAll(".nav-list a, .footer-nav a").forEach(function (link) {
    var href = link.getAttribute("href");
    if (!href || href.charAt(0) !== "/") return;
    var clean = href.replace(/\/$/, "") || "/";
    var current = path || "/";
    if (clean === current) {
      link.setAttribute("aria-current", "page");
    }
  });

  var FORM_ENDPOINT = "https://formsubmit.co/ajax/info@riseedgefoundation.org";
  var FORM_EMAIL = "info@riseedgefoundation.org";

  function setStatus(form, message, kind) {
    var status = form.querySelector("[data-status]");
    if (!status) return;
    status.textContent = message || "";
    status.classList.remove("is-success", "is-error");
    if (kind) status.classList.add(kind);
  }

  document.querySelectorAll("[data-live-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var error = form.querySelector("[data-error]");
      var button = form.querySelector('button[type="submit"]');
      var originalLabel = button ? button.textContent : "";

      if (!form.checkValidity()) {
        form.reportValidity();
        if (error) error.hidden = false;
        setStatus(form, "", "");
        return;
      }

      if (error) error.hidden = true;
      setStatus(form, "Sending…", "");
      if (button) {
        button.disabled = true;
        button.setAttribute("aria-busy", "true");
        button.textContent = "Sending…";
      }

      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form)
      })
        .then(function (response) {
          return response.json().then(function (data) {
            return { ok: response.ok, data: data };
          }).catch(function () {
            return { ok: response.ok, data: null };
          });
        })
        .then(function (result) {
          var success = result.data && (result.data.success === true || result.data.success === "true");
          if (!result.ok || !success) {
            throw new Error("FormSubmit request failed");
          }
          form.reset();
          setStatus(form, "Thank you. Your message was sent to RiseEdge Foundation.", "is-success");
        })
        .catch(function () {
          setStatus(
            form,
            "We could not send this form. Please email " + FORM_EMAIL + " and we will help you.",
            "is-error"
          );
        })
        .then(function () {
          if (button) {
            button.disabled = false;
            button.removeAttribute("aria-busy");
            button.textContent = originalLabel;
          }
        });
    });
  });

  document.querySelectorAll("[data-open-bio]").forEach(function (button) {
    button.addEventListener("click", function () {
      var dialog = document.getElementById(button.getAttribute("data-open-bio"));
      if (dialog && typeof dialog.showModal === "function") {
        dialog.showModal();
      }
    });
  });

  document.querySelectorAll("[data-close-bio]").forEach(function (button) {
    button.addEventListener("click", function () {
      var dialog = button.closest("dialog");
      if (dialog) dialog.close();
    });
  });
})();
