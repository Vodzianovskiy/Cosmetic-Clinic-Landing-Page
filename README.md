# 💅 Cosmetic Clinic Landing Page

One-page, mobile-first clinic landing page with built-in lead capture, WhatsApp chat, EmailJS automation, and Google Sheets logging—configured via a single `js/config.js` file and safe to host on any static platform.

## ✨ Features

- 🟢 WhatsApp integration with floating button
- 📧 Email automation via EmailJS
- 📊 Google Sheets lead tracking
- 🎨 Customizable theme via config
- ✅ Form validation with error messages
- 📱 Mobile-first responsive design
- 🔐 Secure API key management

## 🚀 Quick Start (≈15 minutes)

1. Copy `js/config.example.js` → `js/config.js`.
2. Fill in your clinic info, WhatsApp number, EmailJS keys, and Google Sheets webhook.
3. Open `index.html` in a browser (or serve locally) and test.

## ⚙️ Configuration Guide (`js/config.js`)

- 🏥 Clinic details: `clinicName`, `clinicPhone`, `clinicEmail`, `clinicAddress` populate page copy and meta contact points.
- 💬 WhatsApp: `whatsapp.phoneNumber` (digits only, no +/spaces) and `whatsapp.defaultMessage` for prefilled chat text.
- 📧 EmailJS: `serviceId`, `templateId`, `publicKey`, `recipientEmail` connect the form to your EmailJS template.
- 📊 Google Sheets: `googleSheets.webhookUrl` points to your Apps Script Web App endpoint.
- 🎨 Theme: `theme.primaryColor`, `secondaryColor`, `accentColor` set CSS variables used across the UI.

## 📧 EmailJS Setup

1. 🧑‍💻 Create an EmailJS account.
2. 🛠️ Add an email service (get your `serviceId`).
3. 🧾 Create an email template with variables: `name`, `phone`, `email`, `service`, `message`, `clinic`, `to_email`, `submitted_at` (note `templateId`).
4. 🔑 Copy your Public Key.
5. 📥 Paste `serviceId`, `templateId`, `publicKey`, and `recipientEmail` into `js/config.js`.

## 📊 Google Sheets Integration

1. 📗 Create a Google Sheet with a tab named `Leads`.
2. 📝 Add headers: `timestamp`, `name`, `phone`, `email`, `service`, `message`.
3. 💻 Open **Extensions → Apps Script** and paste your `doPost` handler to append rows.
4. 🚀 Deploy as **Web App** (Execute as: Me, Access: Anyone).
5. 🔗 Copy the Web App URL into `googleSheets.webhookUrl` in `js/config.js`.

## 🎨 Customization

- Update theme colors in `theme` to match your brand palette.
- Edit clinic info fields to refresh hero/contact details sitewide.
- Adjust `whatsapp.defaultMessage` to tailor the prefilled inquiry text.

## ✅ Testing Checklist

- WhatsApp button opens the correct number/message.
- Form validation shows inline errors and blocks invalid inputs.
- EmailJS sends successfully.
- Google Sheets receives each submission.
- Layout responds correctly on mobile/tablet/desktop.
- Theme colors render as configured.

## 🚀 Deployment

- Works on static hosts (Netlify, Vercel, GitHub Pages, etc.).
- Serve over HTTPS to avoid mixed-content issues for EmailJS and Apps Script.
- Keep `js/config.js` untracked; inject secrets only at deploy time if using CI.

## 🎯 Use Cases

- Beauty clinics
- Medical practices
- Consultation businesses
- Any service needing lead capture
