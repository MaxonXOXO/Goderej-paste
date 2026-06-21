# 🪥 Godrej SmartSmile — Clinical Apothecary Platform

Welcome to the **Godrej SmartSmile** codebase. This platform is a next-generation clinical oral care storefront combining custom diagnostic telemetry, interactive AI-powered dentist consultations, and personalized laboratory batch compounding.

---

## 🚀 Key Functional Modules & New Features

Recent updates have elevated the storefront with local LLM-backed interactive consults, advanced search capabilities, custom kits, and visual micro-animations.

### 1. 🤖 Ollama Local LLM Dentist Integration
*   **Active Local Client:** Seamlessly integrates with [Ollama](https://ollama.com) running on `http://localhost:11434` for secure, on-device AI generation.
*   **Automatic Model Detection:** Queries `/api/tags` on startup to detect installed models (prioritizes `Phi-3.5` or `Llama-3`, falling back to the first available model).
*   **Connection State Indicators:** Real-time health badges appear inside the **Virtual Dentist Console** and the **Floating Chat Bubble** to reflect Ollama status:
    *   🟢 `Ollama Connected` (Active model name displayed)
    *   🔵 `Linking Local LLM...` (Connecting)
    *   🟡 `Local simulated model` (Offline fallback mode active)
*   **Fail-Safe Architecture:** Generates prompts within a **4.5-second timeout window** via `AbortController`. If Ollama is offline or times out, the system automatically falls back to an offline clinical reply dictionary mapping patient keywords (e.g. *sensitivity, whitening, gum, price, brush*).

### 2. 🛍️ Standalone Shop Page Routing & Scroll Preservation
*   **Exclusive Shop Mode:** Activating the "Shop" link toggles `showShopOnly`, hiding landing sections (Hero, timeline, scan lab, reviews) to focus entirely on **The Therapeutics Lineup** showcase.
*   **Symmetrical Card Alignment:** Fine-tuned spacing, padding, and layout wrappers to ensure product grid cards align symmetrically.
*   **Scroll Preservation:** Navigating to a product's details page and returning back preserves the user's scroll depth exactly, eliminating jarring jumps.

### 3. 📦 Curated Value Bundles & Grid Sections
*   **Curated Bundle Packs:** Added a new value catalog supporting compound kits (e.g., *Diagnostic Starter Kit*, *Complete Regimen Set*, *Family Enamel Pack*).
*   **Calculated Discounts:** Showcases original prices crossed out alongside discounted prices and percentage savings badges (e.g. `Save 25%`).
*   **Synergistic Integration:** Allows adding entire compound regimes to the cart in a single click.

### 4. 🎛️ Compound Catalog Advanced Filters
*   **Compound Multi-Criteria Filters:** Introduces advanced toggleable panels for:
    *   **Price Thresholds:** `< ₹80.00`, `₹80.00 - ₹95.00`, and `> ₹95.00`.
    *   **Active Ingredients:** Nano-hydroxyapatite (`nHAp`), Active Oxygen, botanical Lipids/`CoQ10`, and Fluoride-Free.
*   **Active Pill Indicators:** Visual indicators trigger when filters are applied, with a quick **Reset Filters** option.

### 5. 🎨 Aesthetic Galleries, Photography & Assets
*   **Interactive Hero Media Carousel:** Toggle between the video **Production Reel** background and the **Diagnostic Gallery**—an auto-scrolling photo carousel displaying high-resolution diagnostic illustrations with smooth slide-in transitions.
*   **Expanded Formulations:**
    *   **Gum Bio-Therapy Paste:** Updated with physical photographic mockup renders located in `products/paste5/`.
    *   **Bio-Active Restoration Paste:** Configured with physical mockup photography in `products/paste4/`.
*   **Tab-Count Matching:** Detail views dynamically compute exact photo counts to match tabs (e.g. exactly 3 thumbnails for 3 custom uploaded product images).

### 6. 🔐 Verification Gates & Secure Payments
*   **User Checkpoints:** Blocks checkouts for unauthenticated users, notifying them and prompting the **Login/Register Modal**. Stored profiles allow authenticated checkouts.
*   **Credit Card Mockup:** Renders input data in real-time onto a mock glassmorphic debit card.
*   **UPI Addresses:** Validates UPI handles (e.g., `name@upi`).
*   **Compounding Pipeline Animation:** Displays clinical compounding steps sequentially during transaction processing.

---

## 🛠️ Technology Stack

*   **Core Library:** React 19.2.6
*   **Build Tool & Dev Server:** Vite 8.0.12
*   **Styling Engine:** Tailwind CSS v4.3.1 (integrated via `@tailwindcss/vite`)
*   **Icon Library:** Lucide React 1.21.0
*   **Animation System:** Framer Motion 12.40.0

---

## 📂 Project Directory Structure

```text
├── public/
│   ├── products/          # Photographic product assets (paste1, paste2, paste3, paste4, paste5, machine)
│   ├── headers/           # Hero slider graphics
│   ├── godrej-logo.png    # Site header logo
│   └── hero-video.mp4     # Production reel background mp4
├── src/
│   ├── assets/            # Fallback SVGs
│   ├── components/        # Interactive modular interfaces
│   │   ├── AIAdvisor.jsx       # Camera upload scan lab & biometric telemetry
│   │   ├── CartDrawer.jsx      # Checkout workflow & glassmorphic payment preview
│   │   ├── CustomerReviews.jsx # Clinical user review grid
│   │   ├── Footer.jsx          # Site map navigation & copyright footer
│   │   ├── HeroAndTimeline.jsx # Hero gallery & timeline benefits
│   │   ├── LoginModal.jsx      # Onboarding verification modal
│   │   ├── MiniDentistChat.jsx # Floating bubble consult console
│   │   ├── Navbar.jsx          # Sticky glassmorphic nav panel
│   │   ├── ProductDetail.jsx   # Tabbed product details & specifications
│   │   ├── ProductShowcase.jsx # Catalog with advanced active-ingredient filters & bundles
│   │   └── VirtualDentist.jsx  # Primary clinical diagnostic consultation panel
│   ├── App.css            # Component styles
│   ├── App.jsx            # Core router, global state, & Ollama client manager
│   ├── index.css          # Design system variables, custom font sheets, & tailwind imports
│   └── main.jsx           # React app mount point
├── package.json           # Active dependencies & scripts
├── vite.config.js         # Vite configuration with tailwindcss plugins
└── README.md              # Documentation index
```

---

## 💻 Local Setup & Execution

### Prerequisites
Ensure you have [Node.js](https://nodejs.org/) (v18+) installed.

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch Development Server
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your web browser.

### 3. Build for Production
```bash
npm run build
```
Production bundles will be compiled to the `dist/` directory.

---

## 🔌 Configuring Local Ollama LLM

To use your local machine to process dentist consultation chats, follow these steps:

1.  **Download Ollama:** Download and install Ollama from [ollama.com](https://ollama.com).
2.  **Pull Preferred Model:** Open a terminal and run:
    ```bash
    ollama pull phi3.5
    ```
    *(Note: You can pull other lightweight models like `llama3.2` or `qwen2.5:0.5b` if you wish).*
3.  **Start the Engine:** Ensure the Ollama background service is running. It exposes an API on `http://localhost:11434`.
4.  **Activate Flag in Code:** Open `src/App.jsx` and set the `USE_LOCAL_LLM` flag to `true` on line 142:
    ```javascript
    // Toggle this flag to true to enable local Ollama LLM integration
    const USE_LOCAL_LLM = true
    ```
5.  **Configure CORS Origins (Crucial for Hosted Sites):**
    Because a production site (like a hosted Netlify URL) runs on HTTPS, browsers require your local Ollama instance to allow cross-origin requests (CORS). You must launch Ollama with the origin environment variable set:
    *   **Windows:**
        1. Close Ollama from the system tray.
        2. Open the Windows Start menu, search for "Environment Variables", and click "Edit the system environment variables".
        3. Under User Variables, click **New** and add:
           * **Variable name:** `OLLAMA_ORIGINS`
           * **Variable value:** `*` (or your specific Netlify site URL)
        4. Relaunch Ollama from the Start menu.
    *   **macOS:**
        1. Terminate the Ollama app.
        2. Launch Ollama from the Terminal with the environment variable:
           ```bash
           OLLAMA_ORIGINS="*" open -a Ollama
           ```
    *   **Linux:**
        1. Edit the systemd service for Ollama:
           ```bash
           sudo systemctl edit ollama.service
           ```
        2. Add the following under the `[Service]` section:
           ```ini
           Environment="OLLAMA_ORIGINS=*"
           ```
        3. Save the file, reload systemd, and restart the service:
           ```bash
           sudo systemctl daemon-reload
           sudo systemctl restart ollama
           ```
6.  **Verify Connection:** Launch the application in dev or production mode. Scroll to the **Consult Dr. ByteSmile** section. The connection tag should turn green and read **Ollama Connected** alongside the active model name.

---

## ☁️ Netlify Deployment

Deploying the **Godrej SmartSmile** platform to Netlify is fully automated using the included `netlify.toml` configuration.

### Git-Linked Continuous Deployment (Recommended)
1. Push this codebase to a git repository (GitHub, GitLab, or Bitbucket).
2. Log in to [Netlify](https://www.netlify.com/) and click **Add new site** > **Import an existing project**.
3. Select your repository provider and authorize access.
4. Choose this repository. Netlify will automatically detect the settings in `netlify.toml`:
   * **Build command:** `npm run build`
   * **Publish directory:** `dist`
5. Click **Deploy Site**.

### Manual Deployment via CLI
If you prefer deploying directly from your local terminal without linking a git repository:
1. Install the Netlify CLI globally:
   ```bash
   npm install -g netlify-cli
   ```
2. Log in to your Netlify account:
   ```bash
   netlify login
   ```
3. Run the production build locally:
   ```bash
   cmd.exe /c npm run build  # On Windows
   npm run build             # On macOS/Linux
   ```
4. Deploy the production directory:
   ```bash
   netlify deploy --prod --dir=dist
   ```

---

## 🎨 Design System & Aesthetics

Built on an **"Apothecary-Chic / Clinical Biotech"** theme:
*   **Palette:** Rich dark background colors (`#080e1c` Deep Navy) contrasting with clean clinical accents (`#00b589` Mint Accent) and soft dental whites (`#f7f9fc`).
*   **Typography:** Editorial font faces importing *Clash Display*, *Space Grotesk*, and *Satoshi* for clean headings, and *Inter* for readable clinical data.
*   **Glassmorphic Overlays:** Semi-transparent borders, dense backdrop-blurs (`backdrop-blur-md`), and radial color overlays (`radial-glow`).

