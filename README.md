# A.Gabayre — Electrical & Power Systems Engineer Portfolio

![Next.js](https://img.shields.io/badge/Next.js-16.2.9-000000?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19.0.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![DeepSeek AI](https://img.shields.io/badge/DeepSeek%20AI-Integration-4B8BBE?style=for-the-badge&logo=openai&logoColor=white)
![Scopus Published](https://img.shields.io/badge/Scopus-IEEE%20Published-FF6F00?style=for-the-badge&logo=scopus&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

A modern, high-performance **Electrical Engineering & Smart Grid Research Portfolio** for **Abdiwali Hussein Mohamed (A.Gabayre)** — ranked #1 Electrical Engineering Graduate at Somali National University (117/120), Scopus-published researcher in EV smart grid loss reduction, and former Power Systems Design Engineer at ENRUN India.

---

## ⚡ Portfolio Previews

| Hero & Engineering Lab | Scopus EV Research | Solar & DG Grid Projects |
| :---: | :---: | :---: |
| ![Hero Showcase](public/assets/img/docs/hero_preview.jpg) | ![Scopus EV Research](public/assets/img/docs/research_preview.jpg) | ![Solar PV Grid](public/assets/img/docs/project_preview.jpg) |

---

## 🔥 Key Features & Capabilities

- **🚀 Static Site Generation (SSG)**: 100% prerendered static HTML (96 SSG routes) powered by Next.js 16 App Router & Turbopack for sub-second global page loads.
- **💬 Dual-Option WhatsApp & AI Assistant Widget**:
  - Direct 1-click WhatsApp messaging to `+252 61 2041117`.
  - In-widget interactive **AI Assistant** powered by DeepSeek API for answering technical engineering inquiries, publications, and skills.
- **⚡ 3-Card Responsive Project Carousel**: Interactive auto-sliding engineering projects carousel displaying ETAP power grid models, 150kW solar PV panels, and substation GSM monitoring schemes.
- **📚 Interactive Project Multi-Image Gallery**: Image slider with figure captions (*Figure 1: Protection Schematics*, *Figure 2: Simulink Waveforms*) for detailed engineering review.
- **🛠️ Software & Tools Section**: Visual logo showcase highlighting proficiency in **MATLAB / Simulink**, **ETAP Power**, **AutoCAD Electrical**, and **Python / Arduino**.
- **📩 Embedded High-Contrast Contact Form**: Interactive inquiry submission card on `#contact` with state validation and instant form routing.

---

## 🛠️ Tech Stack & Architecture

- **Framework**: Next.js 16 (App Router & Turbopack)
- **UI & Styling**: Custom SCSS, Bootstrap 5, Glassmorphism design tokens
- **AI Engine**: DeepSeek Chat API (`deepseek-chat`)
- **Icons & Graphics**: FontAwesome 6, Custom SVG Monogram Assets
- **Deployment Target**: Vercel / Netlify / Node.js SSG

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm** or **yarn**

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/hashitheog/a.wali.git
   cd a.wali
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables** (Optional):
   Create a `.env.local` file in the root directory:
   ```env
   DEEPSEEK_API_KEY=your_deepseek_api_key_here
   NEXT_PUBLIC_WHATSAPP_NUMBER=252612041117
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Build for Production (SSG)**:
   ```bash
   npm run build
   ```

---

## 📂 Project Structure

```
├── app/
│   ├── (homes)/home-2/       # Main Portfolio Home Page
│   ├── (portfolio)/          # Dynamic Project Details Routes ([id])
│   ├── api/chat/             # DeepSeek AI Chatbot Serverless Endpoint
│   ├── layout.jsx            # Global Root Layout & Font Definitions
│   └── favicon.svg           # Custom Monogram "A" Vector Icon
├── components/
│   ├── common/
│   │   └── WhatsAppChatbot.jsx # Dual-Option Floating Chatbot Widget
│   ├── headers/              # Responsive Navigation Headers
│   ├── homes/home-2/         # Hero, Features, Skills, Projects, Research
│   └── portfolio/            # Project Details & Multi-Image Slider
├── data/
│   ├── portfolio.js          # Engineering Projects Metadata & Schematics
│   ├── blogs.js              # Scopus Research & IEEE Conference Papers
│   └── clients.js            # Software Tools Logos (MATLAB, ETAP, AutoCAD)
├── public/
│   └── assets/               # CSS, SASS, Images & Document Icons
└── next.config.mjs           # Next.js Build Configuration & Optimizations
```

---

## 👨‍💻 Author Info

**Abdiwali Hussein Mohamed (A.Gabayre)**
- **Role**: Electrical & Power Systems Engineer | Researcher
- **Education**: B.Sc. Electrical Engineering, Somali National University (SNU) — Ranked #1 (117/120)
- **Email**: [mr.abdiwalihussein@gmail.com](mailto:mr.abdiwalihussein@gmail.com)
- **WhatsApp**: [+252 61 2041117](https://wa.me/252612041117)
- **GitHub**: [github.com/hashitheog/a.wali](https://github.com/hashitheog/a.wali)

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for details.
