# 🎬 Simple Movie Collection App
ITI React-Mini-Evaluation-Project
A modern, elegant movie collection application built with React and Vite. Easily add, organize, and manage your favorite movies with persistent storage and responsive UI.

## [Live Demo](https://mohamedabdel-kawy.github.io/Simple-Image-Project/)
## ✨ Features

- **📝 Add Movies** - Create and manage movies with detailed information (title, genre, duration, image, rating, description)
- **🎨 Responsive Grid Layout** - Beautiful card-based layout that adapts to all screen sizes
- **💾 Persistent Storage** - All movies are automatically saved to local storage
- **🔗 API Integration** - Fetch popular movies from The Movie Database (TMDB) API
- **🎯 Unique IDs** - Each movie is assigned a unique identifier using UUID
- **⚡ Real-time Updates** - Instant feedback and smooth user experience

## 🛠️ Technologies Used

| Technology | Purpose | Version |
|-----------|---------|---------|
| **React** | UI Library | 19.2.4 |
| **Vite** | Build Tool & Dev Server | 8.0.4 |
| **Tailwind CSS** | Utility-first CSS Framework | 3.4.19 |
| **PostCSS** | CSS Processing | 8.5.9 |
| **UUID** | Unique ID Generation | 13.0.0 |
| **ESLint** | Code Quality | 9.39.4 |
| **The Movie DB API** | Movie Data Source | - |

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Simple-Image-Project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 📦 Available Scripts

```bash
# Start development server with hot module replacement
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint to check code quality
npm run lint
```

## 📁 Project Structure

```
src/
├── App.jsx                 # Main application component
├── App.css                 # Application styles
├── main.jsx                # Entry point
├── index.css               # Global styles
└── components/
    ├── Movies.jsx          # Movie list container & state management
    ├── MForm.jsx           # Movie form for adding new movies
    └── Movie.jsx           # Individual movie card component
```

## 🎯 Key Features Explained

### Movie Management
- Add custom movies with all details via the form
- Import popular movies from TMDB API
- Automatic local storage persistence
- Clean, intuitive user interface

### Responsive Design
- Mobile-first approach with Tailwind CSS
- Grid layout adapts from 1 column (mobile) to 5 columns (desktop)
- Smooth scaling across all breakpoints

### Data Persistence
- Movies stored in browser's local storage
- Data persists across browser sessions
- Automatic sync on state changes

## 🎨 UI/UX Design

Built with **Tailwind CSS** for modern, clean aesthetics:
- Dark theme with elegant black background
- High contrast white text for readability
- Responsive card grid layout
- Professional spacing and typography

## 💡 Development Workflow

This project uses:
- **Hot Module Replacement (HMR)** - See changes instantly without refreshing
- **ESLint** - Maintain code quality standards
- **PostCSS + Autoprefixer** - Cross-browser CSS compatibility

## 📝 License

This project is open source and available for educational and personal use.

---

**Built with ❤️ using modern React tooling**
