(() => {
  const cfg = window.CONFIG || {};
  const theme = cfg.theme || {};
  const services = Array.isArray(cfg.services) && cfg.services.length ? cfg.services : [
    { id: "botox", name: "Wrinkle Relaxers", description: "Soften expression lines with precise, natural-looking results." },
    { id: "fillers", name: "Dermal Fillers", description: "Restore volume and contour with hyaluronic acid fillers." },
    { id: "laser", name: "Laser Rejuvenation", description: "Improve tone and texture with modern resurfacing options." },
    { id: "consult", name: "Personalized Consultation", description: "Meet with our specialists to tailor a plan to your goals." }
  ];

  const selectors = {
    form: document.getElementById("contact-form"),
    submitBtn: document.getElementById("submit-btn"),
    status: document.getElementById("form-status"),
    serviceSelect: document.querySelector('select[name="service"]'),
    whatsappBtn: document.getElementById("whatsapp-btn"),
    toast: document.getElementById("toast"),
    mapFrame: document.getElementById("clinic-map"),
    formWhatsapp: document.getElementById("form-whatsapp")
  };

  let isSubmitting = false;
  let emailInitialized = false;

  function setTheme() {
    const root = document.documentElement;
    if (theme.primaryColor) root.style.setProperty("--primary", theme.primaryColor);
    if (theme.primaryColor) root.style.setProperty("--primary-color", theme.primaryColor);
    if (theme.secondaryColor) root.style.setProperty("--secondary", theme.secondaryColor);
    if (theme.accentColor) root.style.setProperty("--accent", theme.accentColor);
  }

  function hydrateClinicInfo() {
    const clinicName = cfg.clinicName || "Cosmetic Clinic";
    const clinicPhone = cfg.clinicPhone || "+1 (555) 123-4567";
    const clinicEmail = cfg.clinicEmail || "hello@clinic.com";
    const clinicAddress = cfg.clinicAddress || "123 Aesthetic Ave, City";

    setText("clinic-name", clinicName);
    setText("clinic-location", cfg.clinicLocation || "Premium Cosmetic Clinic");
    setText("clinic-tagline", cfg.clinicTagline || "Modern cosmetic medicine, natural results.");
    setText("clinic-phone", clinicPhone);
    setText("clinic-email", clinicEmail);
    setText("clinic-address", clinicAddress);
    setText("footer-clinic-name", clinicName);
    setText("footer-clinic-name-inline", clinicName);
    setText("footer-year", new Date().getFullYear());

    const phoneLink = document.getElementById("clinic-phone");
    const emailLink = document.getElementById("clinic-email");
    const footerPhone = document.getElementById("footer-phone");
    const footerEmail = document.getElementById("footer-email");
    phoneLink.href = `tel:${clinicPhone.replace(/\s+/g, "")}`;
    emailLink.href = `mailto:${clinicEmail}`;
    footerPhone.textContent = clinicPhone;
    footerPhone.href = `tel:${clinicPhone.replace(/\s+/g, "")}`;
    footerEmail.textContent = clinicEmail;
    footerEmail.href = `mailto:${clinicEmail}`;
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value) el.textContent = value;
  }

  function populateServices() {
    const grid = document.getElementById("services-grid");
    services.forEach(service => {
      const option = document.createElement("option");
      option.value = service.id;
      option.textContent = service.name;
      selectors.serviceSelect.appendChild(option);

      const card = document.createElement("article");
      card.className = "card";
      card.setAttribute("role", "listitem");
      card.innerHTML = `
        <span class="badge">${service.name}</span>
        <h4 class="service__title">${service.name}</h4>
        <p class="service__desc">${service.description || ""}</p>
      `;
      grid.appendChild(card);
    });
  }

  function updateMap() {
    if (!selectors.mapFrame) return;
    const address = cfg.clinicAddress || "Cosmetic Clinic";
    const src = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
    selectors.mapFrame.src = src;
  }

  function buildWhatsappMessage(serviceValue) {
    const serviceText = getServiceLabel(serviceValue) || "your services";
    const defaultMsg = cfg?.whatsapp?.defaultMessage || "Hello! I'm interested in your services.";
    return `${defaultMsg.replace(/\s+$/, "")} ${serviceText !== "your services" ? `I'm interested in ${serviceText}.` : ""}`.trim();
  }

  function updateWhatsappLink() {
    const number = cfg?.whatsapp?.phoneNumber || "";
    const digitsOnly = number.replace(/[^\d]/g, "");
    const message = buildWhatsappMessage(selectors.serviceSelect.value);
    const link = digitsOnly ? `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}` : "#";
    selectors.whatsappBtn.href = link;
    selectors.whatsappBtn.classList.toggle("is-disabled", !digitsOnly);
  }

  function getServiceLabel(value) {
    const opt = selectors.serviceSelect.querySelector(`option[value="${value}"]`);
    return opt ? opt.textContent : "";
  }

  function showToast(message, type = "info") {
    if (!selectors.toast) return;
    selectors.toast.textContent = message;
    selectors.toast.className = "toast";
    selectors.toast.classList.add("toast--show");
    if (type === "error") selectors.toast.classList.add("toast--error");
    if (type === "success") selectors.toast.classList.add("toast--success");
    setTimeout(() => selectors.toast.classList.remove("toast--show"), 3400);
  }

  function setStatus(message, type) {
    if (!selectors.status) return;
    selectors.status.textContent = message || "";
    selectors.status.className = "form__status";
    if (type === "error") selectors.status.classList.add("form__status--error");
    if (type === "success") selectors.status.classList.add("form__status--success");
  }

  function clearFieldErrors() {
    document.querySelectorAll(".field-error").forEach(el => { el.textContent = ""; });
  }

  function setLoading(state) {
    isSubmitting = state;
    selectors.submitBtn.disabled = state;
    selectors.submitBtn.classList.toggle("btn--loading", state);
  }

  function validate(values) {
    const errors = {};
    if (!values.name) errors.name = "Name is required.";
    if (!values.phone || values.phone.replace(/\D/g, "").length < 8) {
      errors.phone = "Enter a valid phone number.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email || !emailPattern.test(values.email)) {
      errors.email = "Enter a valid email.";
    }
    if (!values.service) errors.service = "Please select a service.";
    if (!values.message || values.message.length < 5) errors.message = "Message is required.";
    return errors;
  }

  function renderFieldErrors(errors) {
    Object.entries(errors).forEach(([key, message]) => {
      const el = document.querySelector(`.field-error[data-for="${key}"]`);
      if (el) el.textContent = message;
    });
  }

  function getFormValues() {
    const formData = new FormData(selectors.form);
    return {
      name: (formData.get("name") || "").trim(),
      phone: (formData.get("phone") || "").trim(),
      email: (formData.get("email") || "").trim(),
      service: formData.get("service") || "",
      serviceLabel: getServiceLabel(formData.get("service")),
      message: (formData.get("message") || "").trim()
    };
  }

  function openWhatsAppWithFormData() {
    clearFieldErrors();
    setStatus("");

    const values = getFormValues();
    const errors = validate(values);
    if (Object.keys(errors).length) {
      renderFieldErrors(errors);
      showToast("Please correct the highlighted fields.", "error");
      setStatus("Please correct the highlighted fields.", "error");
      return;
    }

    const digitsOnly = (cfg?.whatsapp?.phoneNumber || "").replace(/[^\d]/g, "");
    if (!digitsOnly) {
      showToast("WhatsApp number is not configured.", "error");
      return;
    }

    const waMessage = [
      `Hi! I'm ${values.name}.`,
      values.serviceLabel ? `I'm interested in ${values.serviceLabel}.` : "",
      `Please contact me at ${values.phone}.`,
      values.email ? `Email: ${values.email}` : "",
      values.message ? `Message: ${values.message}` : ""
    ].filter(Boolean).join(" ");

    const whatsappUrl = `https://wa.me/${digitsOnly}?text=${encodeURIComponent(waMessage)}`;
    window.open(whatsappUrl, "_blank");
  }

  async function sendEmail(values) {
    const emailCfg = cfg.emailjs || {};
    const requiredFields = [emailCfg.serviceId, emailCfg.templateId, emailCfg.publicKey, emailCfg.recipientEmail];
    const missing = requiredFields.some(v => !v || String(v).includes("YOUR_EMAILJS"));
    if (missing || typeof emailjs === "undefined") {
      return { skipped: true, message: "EmailJS not configured." };
    }

    if (!emailInitialized) {
      emailjs.init(emailCfg.publicKey);
      emailInitialized = true;
    }

    const payload = {
      to_email: emailCfg.recipientEmail,
      clinic: cfg.clinicName || "Cosmetic Clinic",
      name: values.name,
      phone: values.phone,
      email: values.email,
      service: values.serviceLabel,
      message: values.message,
      submitted_at: new Date().toLocaleString()
    };

    const response = await emailjs.send(emailCfg.serviceId, emailCfg.templateId, payload);
    return { skipped: false, response };
  }

  async function sendToSheets(values) {
    const url = cfg.googleSheets?.webhookUrl || "";
    if (!url || url.includes("YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL")) {
      throw new Error("Sheets webhook not configured.");
    }

    const payload = {
      timestamp: new Date().toISOString(),
      name: values.name,
      phone: values.phone,
      email: values.email,
      service: values.serviceLabel,
      message: values.message
    };

    await fetch(url, {
      method: "POST",
      mode: "no-cors", // required for Apps Script without CORS headers
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    return { skipped: false };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;

    clearFieldErrors();
    setStatus("");

    const values = getFormValues();

    const errors = validate(values);
    if (Object.keys(errors).length) {
      renderFieldErrors(errors);
      setStatus("Please correct the highlighted fields.", "error");
      showToast("Please correct the highlighted fields.", "error");
      return;
    }

    setLoading(true);
    let sheetsSuccess = false;
    let emailSuccess = false;

    try {
      await sendToSheets(values);
      sheetsSuccess = true;
    } catch (error) {
      console.error(error);
      sheetsSuccess = false;
    }

    const emailCfg = cfg.emailjs || {};
    const emailConfigured = emailCfg.serviceId && emailCfg.templateId && emailCfg.publicKey && emailCfg.recipientEmail &&
      !emailCfg.serviceId.includes("YOUR_EMAILJS") && !emailCfg.publicKey.includes("YOUR_EMAILJS");
    if (emailConfigured) {
      try {
        await sendEmail(values);
        emailSuccess = true;
      } catch (error) {
        console.warn("EmailJS error (skipping):", error);
        emailSuccess = false;
      }
    } else {
      console.log("EmailJS not configured, skipping email send.");
    }

    if (sheetsSuccess) {
      setStatus("Thank you! Your request has been sent.", "success");
      showToast(emailSuccess ? "Request received. We'll contact you shortly." : "Request saved. Email not sent (EmailJS not configured).", emailSuccess ? "success" : "info");
      selectors.form.reset();
      updateWhatsappLink();
    } else {
      setStatus("Something went wrong. Please try again or call us.", "error");
      showToast("Error sending form. Please try again.", "error");
    }

    setLoading(false);
  }

  function attachEvents() {
    selectors.form.addEventListener("submit", handleSubmit);
    selectors.serviceSelect.addEventListener("change", updateWhatsappLink);
    if (selectors.formWhatsapp) {
      selectors.formWhatsapp.addEventListener("click", openWhatsAppWithFormData);
    }
    document.getElementById("hero-cta").addEventListener("click", () => {
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("services-cta").addEventListener("click", () => {
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("hero-call").addEventListener("click", () => {
      window.location.href = `tel:${(cfg.clinicPhone || "").replace(/\s+/g, "")}`;
    });

    window.addEventListener("scroll", () => {
      if (window.scrollY > 80) {
        selectors.whatsappBtn.classList.add("whatsapp-btn--floating");
      } else {
        selectors.whatsappBtn.classList.remove("whatsapp-btn--floating");
      }
    });
  }

  function init() {
    setTheme();
    hydrateClinicInfo();
    populateServices();
    updateMap();
    updateWhatsappLink();
    attachEvents();
  }

  init();
})();
