(function () {
  const SIGNUPS_KEY = "grabacan_signups_v1";
  const NOTIFY_KEY = "grabacan_notify_v1";

  const form = document.getElementById("grabacan-form");
  const formView = document.getElementById("signup-form-view");
  const confirmView = document.getElementById("confirmation-view");
  const confirmSummary = document.getElementById("confirm-summary");
  const formError = document.getElementById("form-error");
  const canCountInput = document.getElementById("canCount");
  const canButtons = document.querySelectorAll(".can-btn");
  const editBtn = document.getElementById("edit-btn");
  const newSignupBtn = document.getElementById("new-signup-btn");
  const notifyButtons = document.querySelectorAll(".notify-btn");

  let lastSubmission = null;

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  function setCanCount(value) {
    canCountInput.value = value;
    canButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.cans === value);
    });
  }

  canButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setCanCount(btn.dataset.cans);
    });
  });

  function showError(msg) {
    formError.textContent = msg;
    formError.hidden = false;
  }

  function clearError() {
    formError.textContent = "";
    formError.hidden = true;
  }

  function renderSummary(data) {
    const rows = [
      ["Cottage / Lot", data.address],
      ["Put can back", data.placement],
      ["Number of cans", data.canCount],
      ["Name", data.name],
      ["Contact", data.contact],
      ["Trash-day note", data.pickupNote || "Varies / not specified"],
    ];

    confirmSummary.innerHTML = rows
      .map(
        ([label, value]) => `
        <div class="summary-row">
          <dt>${escapeHtml(label)}</dt>
          <dd>${escapeHtml(value)}</dd>
        </div>`
      )
      .join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearError();

    const address = form.address.value.trim();
    const inLoop = form.inLoop.checked;
    const placement = form.placement.value.trim();
    const canCount = canCountInput.value || "1";
    const name = form.name.value.trim();
    const contact = form.contact.value.trim();
    const pickupNote = form.pickupNote.value.trim();

    if (!address) {
      showError("Please enter your cottage address or lot number.");
      form.address.focus();
      return;
    }
    if (!inLoop) {
      showError("Please confirm your cottage is within the Summit Village Association (49615) loop.");
      form.inLoop.focus();
      return;
    }
    if (!placement) {
      showError("Please let us know where to put your can.");
      form.placement.focus();
      return;
    }
    if (!name) {
      showError("Please enter your name.");
      form.name.focus();
      return;
    }
    if (!contact) {
      showError("Please enter a phone number or email so we can reach you.");
      form.contact.focus();
      return;
    }

    lastSubmission = {
      address,
      inLoop,
      placement,
      canCount,
      name,
      contact,
      pickupNote,
      submittedAt: new Date().toISOString(),
    };

    const existing = readJson(SIGNUPS_KEY, []);
    existing.push(lastSubmission);
    writeJson(SIGNUPS_KEY, existing);

    renderSummary(lastSubmission);
    formView.hidden = true;
    confirmView.hidden = false;
    document.getElementById("signup").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  editBtn.addEventListener("click", () => {
    confirmView.hidden = true;
    formView.hidden = false;
    if (lastSubmission) {
      form.address.value = lastSubmission.address;
      form.inLoop.checked = lastSubmission.inLoop;
      form.placement.value = lastSubmission.placement;
      setCanCount(lastSubmission.canCount);
      form.name.value = lastSubmission.name;
      form.contact.value = lastSubmission.contact;
      form.pickupNote.value = lastSubmission.pickupNote;
    }
  });

  newSignupBtn.addEventListener("click", () => {
    form.reset();
    setCanCount("1");
    clearError();
    confirmView.hidden = true;
    formView.hidden = false;
    form.address.focus();
  });

  // "Coming Soon" Notify Me toggles (persisted in localStorage)
  const savedNotify = new Set(readJson(NOTIFY_KEY, []));

  function syncNotifyButton(btn) {
    const active = savedNotify.has(btn.dataset.feature);
    btn.classList.toggle("is-saved", active);
    btn.textContent = active ? "✓ Saved locally (not live yet)" : "Notify Me (Coming Soon)";
    btn.setAttribute("aria-pressed", String(active));
  }

  notifyButtons.forEach((btn) => {
    syncNotifyButton(btn);
    btn.addEventListener("click", () => {
      const feature = btn.dataset.feature;
      if (savedNotify.has(feature)) {
        savedNotify.delete(feature);
      } else {
        savedNotify.add(feature);
      }
      writeJson(NOTIFY_KEY, Array.from(savedNotify));
      syncNotifyButton(btn);
    });
  });
})();
