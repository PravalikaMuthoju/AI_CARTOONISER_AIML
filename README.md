# 🌱 AgroLearn – Sustainable Farming, Gamified

## 🎯 Project Objective
AgroLearn is a simple, interactive platform designed for farmers and students to learn about sustainable farming practices through a gamified experience.

---

## 📜 The Build Prompt
Here is the exact prompt used to generate this application:

> **Project Name:** 🌱 AgroLearn – Sustainable Farming, Gamified
> 
> **Objective:**
> Create a simple, interactive platform for farmers and students to learn sustainable farming using gamification.
> 
> **Tech Stack:**
> - React (Vite)
> - Functional Components
> - Tailwind CSS
> - npm package manager
> 
> **Features to Implement:**
> 1. **DASHBOARD:**
>    - Show Sustainability Score, AgroCoins (reward points), and Daily Streak.
>    - Quick Action buttons for Education and Schemes.
> 2. **EDUCATION MODULE:**
>    - Display 3 cards: Soil Health Management, Water Conservation & Drip Irrigation, Organic Pest Control Techniques.
>    - Each card includes: Title, Description, and a "Watch Video" button.
>    - Video URLs:
>      - Soil Health: `https://www.youtube.com/watch?v=W6HyGx-pqkI`
>      - Water Conservation: `https://www.youtube.com/watch?v=melP6QGp3lk`
>      - Organic Pest Control: `https://www.youtube.com/watch?v=yHQWs6uqnNE`
>    - Video URLs are opened directly in a new tab using `window.open(URL, "_blank", "noopener,noreferrer")`.
> 3. **GOVERNMENT SCHEMES:**
>    - Include: PM-KISAN, Soil Health Card, PMFBY, Kisan Credit Card, and PKVY.
>    - Show Name, Description, and Eligibility for each.
> 4. **GAMIFICATION:**
>    - Users earn 50 AgroCoins and +2 Sustainability Score when clicking "Watch Video" for the first time.
>    - Show real-time feedback using toast notifications (sonner).
>    - Modules show a "Completed" status and reward confirmation once finished.
> 5. **UI/UX:**
>    - Responsive, card-based layout with a green/nature theme (`bg-stone-50`, `bg-green-700`).
>    - Use Lucide React icons for a professional look.
>    - Simple state-based navigation (no router needed).
> 
> **Important Fixes:**
> - Do NOT use `<video>` tags for YouTube links.
> - No embedded broken players.
> - Ensure clickable "Watch Video" buttons open in new tabs.

---

## 🚀 Getting Started

### Local Development
1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Run the development server:**
   ```bash
   npm run dev
   ```

### Deployment (Vercel)
1. Push your code to a GitHub repository.
2. Connect the repository to [Vercel](https://vercel.com).
3. The build settings should automatically detect Vite. Click **Deploy**.

---

## 🛠️ Tech Stack
- **Frontend:** React + Vite
- **Styling:** Tailwind CSS (via CDN)
- **Icons:** Lucide React
- **Notifications:** Sonner
