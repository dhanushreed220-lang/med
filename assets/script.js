// ============================================================
// Meridian Health — site script (vanilla JS, no dependencies)
// ============================================================

(function () {
  "use strict";

  /* ---------- Mobile nav toggle ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".fade-up");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("in");
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Symptom → Specialist matcher (hero signature widget) ---------- */
  var SYMPTOM_MAP = {
    "Chest discomfort": { dept: "Cardiology", icon: "♥", note: "See a cardiologist promptly. If pain is severe or sudden, seek emergency care." },
    "Persistent cough": { dept: "Pulmonology", icon: "≋", note: "A pulmonologist can evaluate airway and lung function." },
    "Joint pain": { dept: "Orthopedics", icon: "✛", note: "Orthopedic specialists handle bones, joints, and mobility." },
    "Skin rash": { dept: "Dermatology", icon: "✦", note: "Dermatology can diagnose and treat skin, hair, and nail concerns." },
    "Anxiety or low mood": { dept: "Mental Health", icon: "◐", note: "Our counselors and psychiatrists offer confidential support." },
    "Child fever": { dept: "Pediatrics", icon: "✿", note: "Pediatrics specializes in care for infants, kids, and teens." },
    "Blurred vision": { dept: "Ophthalmology", icon: "◎", note: "An ophthalmologist can check eye health and vision changes." },
    "Stomach pain": { dept: "Gastroenterology", icon: "≈", note: "Gastroenterology covers digestive and abdominal concerns." }
  };

  var chips = document.querySelectorAll(".matcher .chip");
  var resultBox = document.getElementById("matcherResult");

  function renderResult(label) {
    if (!resultBox) return;
    var data = SYMPTOM_MAP[label];
    if (!data) return;
    resultBox.innerHTML =
      '<div class="icon" aria-hidden="true">' + data.icon + "</div>" +
      "<div>" +
      "<strong>" + data.dept + "</strong>" +
      "<span>" + data.note + "</span>" +
      "</div>";
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) {
        c.classList.remove("active");
        c.setAttribute("aria-pressed", "false");
      });
      chip.classList.add("active");
      chip.setAttribute("aria-pressed", "true");
      renderResult(chip.textContent.trim());
    });
  });

  if (chips.length && resultBox) {
    chips[0].classList.add("active");
    renderResult(chips[0].textContent.trim());
  }

  /* ---------- Appointment booking form (contact page) ---------- */
  var slotGrid = document.getElementById("slotGrid");
  var slotInput = document.getElementById("selectedSlot");
  if (slotGrid) {
    slotGrid.querySelectorAll(".slot").forEach(function (slot) {
      if (slot.classList.contains("full")) return;
      slot.addEventListener("click", function () {
        slotGrid.querySelectorAll(".slot").forEach(function (s) {
          s.classList.remove("selected");
        });
        slot.classList.add("selected");
        if (slotInput) slotInput.value = slot.textContent.trim();
      });
    });
  }

  var bookingForm = document.getElementById("bookingForm");
  var successBox = document.getElementById("bookingSuccess");
  if (bookingForm) {
    bookingForm.addEventListener("submit", function (e) {
      e.preventDefault();

      if (slotInput && !slotInput.value) {
        var hint = document.getElementById("slotHint");
        if (hint) {
          hint.textContent = "Please select an available time slot above.";
          hint.style.color = "#E8714F";
        }
        return;
      }

      var data = new FormData(bookingForm);
      var name = data.get("fullName") || "there";

      if (successBox) {
        successBox.innerHTML =
          '<div class="icon" aria-hidden="true">✓</div>' +
          "<div><strong>Request received, " + escapeHtml(name) + ".</strong>" +
          "<p style='margin:4px 0 0;color:var(--ink-soft);font-size:14px;'>" +
          "We'll confirm your " + escapeHtml(data.get("department") || "appointment") +
          " visit for " + escapeHtml(slotInput ? slotInput.value : "") +
          " by email or phone within one business day.</p></div>";
        successBox.classList.add("show");
        successBox.setAttribute("tabindex", "-1");
        successBox.focus();
      }

      bookingForm.reset();
      if (slotGrid) slotGrid.querySelectorAll(".slot").forEach(function (s) { s.classList.remove("selected"); });
      if (slotInput) slotInput.value = "";
    });
  }

  function escapeHtml(str) {
    var div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  /* ---------- Contact / newsletter quick forms (no backend — graceful UI feedback) ---------- */
  document.querySelectorAll("[data-quick-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = form.querySelector("button[type=submit]");
      if (!btn) return;
      var original = btn.textContent;
      btn.textContent = "Sent ✓";
      btn.disabled = true;
      setTimeout(function () {
        btn.textContent = original;
        btn.disabled = false;
        form.reset();
      }, 2400);
    });
  });
})();
