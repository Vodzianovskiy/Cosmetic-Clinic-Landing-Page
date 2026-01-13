// ====================================
// CONFIGURATION FILE
// ====================================
// Copy this file to "config.js" and fill in your actual values
// NEVER commit config.js to git!

const CONFIG = {
  // CLINIC INFORMATION
  clinicName: "Your Clinic Name",
  clinicPhone: "+1234567890",
  clinicEmail: "clinic@example.com",
  clinicAddress: "123 Main St, City, Country",

  // WHATSAPP SETTINGS
  whatsapp: {
    phoneNumber: "4234235435", // Format: country code + number (no + or spaces)
    defaultMessage: "Hello! I'm interested in your services.",
  },

  // EMAIL INTEGRATION (EmailJS)
  emailjs: {
    serviceId: "YOUR_EMAILJS_SERVICE_ID",
    templateId: "YOUR_EMAILJS_TEMPLATE_ID",
    publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
    recipientEmail: "clinic@example.com",
  },

  // GOOGLE SHEETS INTEGRATION
  googleSheets: {
    webhookUrl:
      "https://script.google.com/macros/s/AKfycbw3pZCn298U3RkzD3-9ujkdAeh-Gp9XpVW5FD1YcElUhPvaVs6t8xvAEr8nyt_NTXvX/exec",
  },

  // WEBSITE CUSTOMIZATION
  theme: {
    primaryColor: "#4A90E2",
    secondaryColor: "#50C878",
    accentColor: "#FF6B6B",
  },
};

// Don't modify below this line
if (typeof window !== "undefined") {
  window.CONFIG = { ...(window.CONFIG || {}), ...CONFIG };
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = CONFIG;
}
