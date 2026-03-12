# SniperThink - Interactive Strategy Flow

An interactive, scroll-driven frontend experience built for the SniperThink hiring assignment. This project demonstrates modern React architecture, advanced UI/UX animation, and seamless full-stack API integration.

**Live Frontend (Vercel):** [Insert your Vercel URL here]
**Live API (Render):** [Insert your Render URL here]
**Video Walkthrough:** [Insert your Video URL here]

---

## 🎯 Project Overview

This application visually explains the "SniperThink Method" through a dynamic, scroll-based storytelling experience. It features a custom-built, glassmorphism UI with smooth transitions, stagger-loaded elements, and a fully functional backend to handle user interest submissions.

### Key Features
* **Interactive Scroll Tracking:** A top progress bar and a vertical timeline dynamically fill based on the user's scroll position in the viewport.
* **Scroll-Triggered Animations:** Step cards animate into view (fade, slide, and un-blur) only when they enter the viewport to optimize performance.
* **Micro-Interactions:** Cards scale and glow on hover to provide tactile user feedback.
* **Dynamic Rendering:** Content is not hardcoded; strategy steps are mapped iteratively from a structured, scalable data source.
* **Full-Stack API Integration:** A custom Node.js/Express backend handles POST requests, simulating network latency to demonstrate robust frontend state management (Idle -> Loading -> Success/Error).
* **Responsive Design:** Thoughtfully adapted layouts for both mobile and desktop screens using Tailwind CSS.

---

## 🛠️ Tech Stack

**Frontend:**
* **React (Vite):** Chosen for blazing-fast hot module replacement and optimized production builds.
* **Tailwind CSS:** Used for all styling to maintain a clean codebase without relying on pre-built UI templates.
* **Framer Motion:** Implemented for declarative, physics-based scroll and interaction animations.
* **Axios:** For handling HTTP requests to the backend.
* **Lucide React:** For clean, scalable SVG icons.

**Backend:**
* **Node.js & Express:** Lightweight server to handle the `/api/interest` endpoint.
* **CORS:** Configured to allow cross-origin requests from the Vercel frontend.

---

## 🏗️ Architecture & Decisions

1. **State Management:** Instead of using multiple boolean flags (`isLoading`, `isError`), the form utilizes a single, unified `status` state machine (`idle` | `loading` | `success` | `error`). This prevents impossible UI states and keeps the component clean.
2. **Separation of Concerns:** Data for the timeline is isolated in `src/data/strategySteps.js`. This keeps the JSX clean and ensures the architecture is scalable if the data were to eventually come from a CMS or database.
3. **Deployment Strategy:** The application is split for optimal hosting. The static React frontend is deployed to Vercel for edge-network speed, while the Node.js API is hosted on Render to support persistent server-side execution.

---

## 📂 Folder Structure

```text
sniperthink-assignment/
├── backend/
│   ├── package.json
│   └── server.js                 # Express API and routes
├── frontend/
│   ├── public/
│   │   └── logo.svg              # Custom SVG favicon
│   ├── src/
│   │   ├── components/
│   │   │   ├── InterestForm.jsx  # Handles API state and form UI
│   │   │   └── StepCard.jsx      # Framer Motion animated card
│   │   ├── data/
│   │   │   └── strategySteps.js  # Scalable data source
│   │   ├── App.jsx               # Layout and scroll tracking logic
│   │   ├── index.css             # Tailwind imports
│   │   └── main.jsx              # React entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## 💻 Local Setup Instructions

To run this project locally, you will need Node.js installed on your machine.

**1. Clone the repository**
```bash
git clone [https://github.com/YOUR_GITHUB_USERNAME/sniperthink-assignment.git](https://github.com/YOUR_GITHUB_USERNAME/sniperthink-assignment.git)
cd sniperthink-assignment
```

**2. Start the Backend Server**
Open a terminal and run:
```bash
cd backend
npm install
node server.js
```
*The server will start on http://localhost:10000*

**3. Start the Frontend Application**
Open a second terminal window and run:
```bash
cd frontend
npm install
npm run dev
```
*The application will be available at http://localhost:5173*

---

## 👨‍💻 Author

**Sankar Ayudham**
