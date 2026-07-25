document.getElementById("year").textContent = new Date().getFullYear();

const FORMSUBMIT_ENDPOINT = "https://formsubmit.co/ajax/khinewailwin145@gmail.com";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Mobile nav toggle

const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// WhatsApp floating widget

const whatsappFab = document.getElementById("whatsapp-fab");
const whatsappPanel = document.getElementById("whatsapp-panel");
const whatsappClose = document.getElementById("whatsapp-close");

function closeWhatsappPanel() {
  whatsappPanel.hidden = true;
  whatsappFab.setAttribute("aria-expanded", "false");
}

function openWhatsappPanel() {
  whatsappPanel.hidden = false;
  whatsappFab.setAttribute("aria-expanded", "true");
}

whatsappFab.addEventListener("click", () => {
  if (whatsappPanel.hidden) {
    openWhatsappPanel();
  } else {
    closeWhatsappPanel();
  }
});

whatsappClose.addEventListener("click", () => {
  closeWhatsappPanel();
  whatsappFab.focus();
});

document.addEventListener("click", (event) => {
  if (whatsappPanel.hidden) return;
  const clickedInside =
    whatsappPanel.contains(event.target) || whatsappFab.contains(event.target);
  if (!clickedInside) {
    closeWhatsappPanel();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !whatsappPanel.hidden) {
    closeWhatsappPanel();
    whatsappFab.focus();
  }
});

// Enquiry form (bottom-funnel)

const form = document.getElementById("enquiry-form");
const submitBtn = document.getElementById("submit-btn");
const statusEl = document.getElementById("form-status");

const fields = {
  name: { input: document.getElementById("name"), error: document.getElementById("name-error") },
  email: { input: document.getElementById("email"), error: document.getElementById("email-error") },
  message: { input: document.getElementById("message"), error: document.getElementById("message-error") },
};

function setFieldError(fieldMap, key, message) {
  const { input, error } = fieldMap[key];
  error.textContent = message;
  input.classList.toggle("invalid", Boolean(message));
}

function clearErrors(fieldMap, status) {
  Object.keys(fieldMap).forEach((key) => setFieldError(fieldMap, key, ""));
  status.textContent = "";
  status.className = "form-status";
}

function speakThankYou() {
  if (!("speechSynthesis" in window)) return;
  const utterance = new SpeechSynthesisUtterance(
    "Thank you for your submission. We will get back in 3 business days."
  );
  window.speechSynthesis.speak(utterance);
}

function validate() {
  let isValid = true;

  if (!fields.name.input.value.trim()) {
    setFieldError(fields, "name", "Please enter your name.");
    isValid = false;
  }

  const emailValue = fields.email.input.value.trim();
  if (!emailValue) {
    setFieldError(fields, "email", "Please enter your email.");
    isValid = false;
  } else if (!EMAIL_REGEX.test(emailValue)) {
    setFieldError(fields, "email", "Please enter a valid email address.");
    isValid = false;
  }

  if (!fields.message.input.value.trim()) {
    setFieldError(fields, "message", "Please enter a message.");
    isValid = false;
  }

  return isValid;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearErrors(fields, statusEl);

  if (!validate()) {
    return;
  }

  const payload = {
    name: fields.name.input.value.trim(),
    email: fields.email.input.value.trim(),
    company: document.getElementById("company").value.trim(),
    message: fields.message.input.value.trim(),
    _subject: "New Enquiry — Northline Website",
  };

  submitBtn.disabled = true;
  statusEl.textContent = "Sending…";
  statusEl.className = "form-status";

  try {
    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json().catch(() => null);

    if (response.ok && result?.success !== "false") {
      statusEl.textContent = "Thanks — your message has been sent. We'll be in touch soon.";
      statusEl.className = "form-status success";
      form.reset();
      speakThankYou();
    } else {
      statusEl.textContent = "Something went wrong sending your message. Please try again.";
      statusEl.className = "form-status error";
    }
  } catch (err) {
    statusEl.textContent = "Network error — please check your connection and try again.";
    statusEl.className = "form-status error";
  } finally {
    submitBtn.disabled = false;
  }
});

// Free Growth Audit Checklist (lead magnet, top-of-funnel)

const auditForm = document.getElementById("audit-form");
const auditSubmitBtn = document.getElementById("audit-submit-btn");
const auditStatusEl = document.getElementById("audit-form-status");
const auditRevealLink = document.getElementById("audit-reveal-link");
const auditUpsellLink = document.getElementById("audit-upsell-link");

const auditFields = {
  name: { input: document.getElementById("audit-name"), error: document.getElementById("audit-name-error") },
  email: { input: document.getElementById("audit-email"), error: document.getElementById("audit-email-error") },
};

function validateAudit() {
  let isValid = true;

  if (!auditFields.name.input.value.trim()) {
    setFieldError(auditFields, "name", "Please enter your name.");
    isValid = false;
  }

  const emailValue = auditFields.email.input.value.trim();
  if (!emailValue) {
    setFieldError(auditFields, "email", "Please enter your email.");
    isValid = false;
  } else if (!EMAIL_REGEX.test(emailValue)) {
    setFieldError(auditFields, "email", "Please enter a valid email address.");
    isValid = false;
  }

  return isValid;
}

auditForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearErrors(auditFields, auditStatusEl);
  auditRevealLink.hidden = true;
  auditUpsellLink.hidden = true;

  if (!validateAudit()) {
    return;
  }

  const payload = {
    name: auditFields.name.input.value.trim(),
    email: auditFields.email.input.value.trim(),
    _subject: "Growth Audit Checklist Request — Northline Website",
    _autoresponse: "Thanks for requesting the Northline Growth Audit Checklist. Here it is: https://khinewailwin.github.io/Sample-Repo/growth-audit-checklist.html",
  };

  auditSubmitBtn.disabled = true;
  auditStatusEl.textContent = "Sending…";
  auditStatusEl.className = "form-status";

  try {
    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json().catch(() => null);

    if (response.ok && result?.success !== "false") {
      auditStatusEl.textContent = "Sent! Check your inbox — and open it below.";
      auditStatusEl.className = "form-status success";
      auditRevealLink.hidden = false;
      auditUpsellLink.hidden = false;
      auditForm.reset();
    } else {
      auditStatusEl.textContent = "Something went wrong. Please try again.";
      auditStatusEl.className = "form-status error";
    }
  } catch (err) {
    auditStatusEl.textContent = "Network error — please check your connection and try again.";
    auditStatusEl.className = "form-status error";
  } finally {
    auditSubmitBtn.disabled = false;
  }
});
