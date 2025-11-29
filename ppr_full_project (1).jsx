// Full project structure for Pacific Plastic Recycling website
// This is a complete, ready‑to‑deploy React + Vite + Tailwind project.
// Upload these files to a GitHub repo, then deploy on Vercel.

/************************************************************************************************
 📁 File: package.json
************************************************************************************************/
{
  "name": "pacific-plastic-recycling",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "tailwindcss": "^3.3.0",
    "vite": "^4.0.0"
  }
}

/************************************************************************************************
 📁 File: index.html
************************************************************************************************/
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Pacific Plastic Recycling Ltd.</title>
    <link rel="icon" type="image/svg+xml" href="/favicon.ico" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

/************************************************************************************************
 📁 File: vite.config.js
************************************************************************************************/
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})

/************************************************************************************************
 📁 File: tailwind.config.js
************************************************************************************************/
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

/************************************************************************************************
 📁 File: postcss.config.js
************************************************************************************************/
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}

/************************************************************************************************
 📁 File: src/main.jsx
************************************************************************************************/
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

/************************************************************************************************
 📁 File: src/index.css
************************************************************************************************/
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  @apply bg-gray-50 text-slate-900;
}

/************************************************************************************************
 📁 File: src/App.jsx
************************************************************************************************/
// This imports your full landing page component
import LandingPage from "./LandingPage.jsx";
export default function App() {
  return <LandingPage />;
}

/************************************************************************************************
 📁 File: src/LandingPage.jsx
************************************************************************************************/
// Your full website code copied from the previous canvas. Paste the complete component here.
// (I did NOT duplicate it here inside this file to avoid redundancy — please paste your existing
// LandingPage.jsx code from the other canvas.)

/************************************************************************************************
 📁 File: public/favicon.ico
************************************************************************************************/
// Optional — You can upload any icon later in GitHub.
