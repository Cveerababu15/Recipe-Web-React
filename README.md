# 🍔 Recipe Finder Website

Welcome to the **Recipe Finder**, an eye-stunning, modern web application that allows users to explore, search, and discover delicious recipes from around the world. Built with React and Vite, it features a glassmorphism design, smooth micro-animations, and a fully featured recipe details modal.

## ✨ Features

- **Modern Glassmorphism UI:** Stunning aesthetic featuring vibrant gradients and blurred backdrops.
- **Dynamic Search:** Instantly search for recipes (e.g., "Pasta", "Chicken", "Beef").
- **Dark Mode Integration:** Seamless toggle between light and sleek dark mode layouts.
- **Recipe Deep-Dive:** Click any recipe card to open a beautifully styled frosted-glass modal showing full ingredients and instructions.
- **Responsive Design:** Optimized for both mobile devices and desktop screens.

## 🚀 Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Bundler:** [Vite](https://vitejs.dev/)
- **Styling:** Vanilla CSS (Outfit Font, Glassmorphism, CSS Grid)
- **API Data:** TheMealDB API

## 🛠️ Installation & Setup

To run this project locally, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone <YOUR_GITHUB_REPO_URL>
   cd Recipe-Finder-Website
   ```

2. **Install Dependencies:**
   Make sure you have [Node.js](https://nodejs.org/) installed, then run:
   ```bash
   npm install
   ```

3. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

## 📁 Project Structure

```
src/
├── components/
│   ├── Loader.jsx         # Centered loading animation
│   ├── Navbar.jsx         # Sticky glassmorphism header w/ Dark mode toggle
│   ├── RecipeCard.jsx     # Interactive hover-scaling grid item
│   ├── RecipeModal.jsx    # Pop-up deep dive with ingredients mapping
│   ├── SearchBar.jsx      # Pill-style search interface
│   └── styles/            # Component-specific CSS files
├── pages/
│   ├── Home.jsx           # Main grid layout page
│   └── Home.css
├── utils/
│   └── api.js             # API fetching tools
├── App.jsx                # Root application layout
└── index.css / App.css    # Global resets and Typography (Outfit Font)
```

## 🐛 Recent Updates
- **Ingredient Fix:** Addressed a typo to ensure `strIngredient` loops map correctly.
- **UI Overhaul:** Added scaling effects, shadow depth, frosted glass modals, and centered loaders.

---
*Crafted with ❤️ and React.*
