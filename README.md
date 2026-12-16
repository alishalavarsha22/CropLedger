# 🌾 CropLedger — Digital Farm Expense & Profitability Management

> **Track:** AgriTech & Sustainable Agriculture (Intermediate)  
> **Live Demo:** `[https://ai.studio/apps/7ad59ac7-40b7-4fb4-b409-ba82baaa666c]`

---

## 📌 Problem Statement
Smallholder farmers often maintain informal or scattered records of seed purchases, fertiliser expenses, labour costs, equipment rentals, and harvest sales. Without organized financial records—and without clearly separating projected estimates from actual realized revenue—understanding true cultivation profitability and planning future crop seasons becomes difficult.

---

## 💡 Our Solution
**CropLedger** is a responsive, farmer-centric web application built to help small farmers record crop-wise and season-wise cultivation expenses, track expected vs. actual harvest yields and sales, calculate break-even metrics, and make data-driven farming decisions—accessible in **English, తెలుగు (Telugu), and हिंदी (Hindi)** with a **hands-free Voice Assistant**.

---

## ✨ Core & Innovative Features

### 1. Core MVP Capabilities
- **Crop & Season Lifecycle Management:** Create and track independent crop cycles (e.g., Kharif, Rabi) with plot acreage and stage tracking (*Ongoing* vs. *Completed*).
- **Categorized Cultivation Expense Logger:** Record and manage expenses across **Seeds**, **Fertiliser**, **Labour**, **Equipment Rental**, and **Other Inputs**.
- **Strict Separation of Estimated vs. Actual Revenue:** Prevents projected harvest values from blending into realized cash income, displaying **Estimated Net Profit/Loss** and **Actual Net Profit/Loss** independently.
- **Cross-Crop & Cross-Season Comparison:** Compare cultivation costs, cost per acre, yields, and net profit margins across multiple crops and seasons.

### 2. Value-Added Innovations
- **Break-Even Calculator:** Automatically computes **Break-Even Yield (Quintals)** and **Break-Even Price per Quintal** for every crop-season cycle.
- **Expense Breakdown & Trends:** Visual charts highlighting spending distribution across input categories and seasons.
- **Exportable & Printable Financial Reports:** Dedicated **Financial Report (Backend Data)** view supporting one-click **CSV Export** and **Print / Save PDF**.
- **Multilingual UI (English, తెలుగు, हिंदी):** Instant language switcher with intuitive icons tailored for regional farmers.
- **Female Voice Assistant ("Farm Voice Assistant"):** Powered by Web Speech API (`SpeechRecognition` & `speechSynthesis`) so farmers can ask profitability questions or log expenses by voice and receive spoken replies in their preferred language.
- **Farmer Help & Helpline Guide:** Built-in 3-step onboarding modal with direct **Kisan Call Centre (`1800-180-1551`)** support info.

---

## 🧮 Key Financial Formulas Used
- **Total Cultivation Cost** $= \sum (\text{Seeds} + \text{Fertiliser} + \text{Labour} + \text{Equipment Rental} + \text{Other})$
- **Estimated Revenue** $= \text{Expected Yield} \times \text{Expected Price per Quintal}$
- **Actual Revenue** $= \text{Sold Quantity} \times \text{Realized Sale Price per Quintal}$
- **Actual Net Profit / Loss** $= \text{Actual Revenue} - \text{Total Cultivation Cost}$
- **Break-Even Yield** $= \dfrac{\text{Total Cultivation Cost}}{\text{Sale Price per Quintal}}$
- **Break-Even Price** $= \dfrac{\text{Total Cultivation Cost}}{\text{Harvested / Expected Yield}}$

---

## 🛠️ Technology Stack
- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **AI & Prototyping:** Google AI Studio (Gemini)
- **Voice & Accessibility:** Browser Web Speech API (`SpeechRecognition` & `speechSynthesis`)
- **Storage & Export:** LocalStorage persistence, CSV & Print/PDF report generation
- **Hosting:** GitHub & GitHub Pages

---

## ⚙️ How to Run Locally

```bash
# 1. Clone the repository
git clone [https://github.com/](https://github.com/)<your-username>/<your-repo-name>.git

# 2. Navigate to the project folder
cd <your-repo-name>

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
