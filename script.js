document.getElementById("year").textContent = new Date().getFullYear();

const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

const form = document.getElementById("enquiry-form");
const submitBtn = document.getElementById("submit-btn");
const statusEl = document.getElementById("form-status");

const fields = {
  name: { input: document.getElementById("name"), error: document.getElementById("name-error") },
  email: { input: document.getElementById("email"), error: document.getElementById("email-error") },
  message: { input: document.getElementById("message"), error: document.getElementById("message-error") },
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setFieldError(key, message) {
  const { input, error } = fields[key];
  error.textContent = message;
  input.classList.toggle("invalid", Boolean(message));
}

function clearErrors() {
  Object.keys(fields).forEach((key) => setFieldError(key, ""));
  statusEl.textContent = "";
  statusEl.className = "form-status";
}

function validate() {
  let isValid = true;

  if (!fields.name.input.value.trim()) {
    setFieldError("name", "Please enter your name.");
    isValid = false;
  }

  const emailValue = fields.email.input.value.trim();
  if (!emailValue) {
    setFieldError("email", "Please enter your email.");
    isValid = false;
  } else if (!EMAIL_REGEX.test(emailValue)) {
    setFieldError("email", "Please enter a valid email address.");
    isValid = false;
  }

  if (!fields.message.input.value.trim()) {
    setFieldError("message", "Please enter a message.");
    isValid = false;
  }

  return isValid;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearErrors();

  if (!validate()) {
    return;
  }

  const payload = {
    name: fields.name.input.value.trim(),
    email: fields.email.input.value.trim(),
    company: document.getElementById("company").value.trim(),
    message: fields.message.input.value.trim(),
  };

  submitBtn.disabled = true;
  statusEl.textContent = "Sending…";
  statusEl.className = "form-status";

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      statusEl.textContent = "Thanks — your message has been sent. We'll be in touch soon.";
      statusEl.className = "form-status success";
      form.reset();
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
