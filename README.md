# 📚 FocusFlow - Student Productivity Dashboard

![FocusFlow Screenshot](/.gemini/antigravity/brain/b6c641cd-e5a2-4939-b98e-72f30c90d43d/home_page_1771318909433.png)

A modern, fully-featured student productivity SaaS dashboard built with **React**, **React Router**, and **plain CSS**. Track tasks, manage time with the Pomodoro Technique, and visualize your productivity—all in a beautiful, responsive interface.

## ✨ Features

### 🎯 Core Functionality
- **Task Manager** - Create, complete, and delete tasks with descriptions
- **Pomodoro Timer** - 25-minute focus sessions with visual countdown
- **Analytics Dashboard** - CSS-based charts and productivity insights
- **Profile Management** - Editable user information with LocalStorage persistence
- **Dark/Light Mode** - Seamless theme switching with preference persistence
- **Fully Responsive** - Mobile-first design that works on all devices

### 🎨 Design Highlights
- Modern, professional SaaS aesthetic
- Gradient backgrounds and smooth animations
- Card-based layout with soft shadows
- Custom CSS progress bars and charts (no external libraries)
- Floating theme toggle button
- Collapsible sidebar for dashboard pages

## 🚀 Tech Stack

- **React 18** - Functional components with hooks
- **React Router DOM** - Client-side routing
- **Vite** - Fast build tool and dev server
- **Plain CSS** - No UI libraries (Tailwind, Bootstrap, Material UI)
- **LocalStorage** - Client-side data persistence

## 📦 Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd FocusFlow

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🗂️ Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation bar with mobile menu
│   ├── Sidebar.jsx         # Dashboard sidebar navigation
│   ├── TaskCard.jsx        # Individual task component
│   ├── Timer.jsx           # Pomodoro timer with circular progress
│   └── ThemeToggle.jsx     # Dark/light mode switcher
│
├── pages/
│   ├── Home.jsx            # Landing page with hero section
│   ├── Dashboard.jsx       # Main dashboard with tasks & timer
│   ├── Analytics.jsx       # Productivity analytics & charts
│   ├── Profile.jsx         # User profile management
│   └── NotFound.jsx        # 404 error page
│
├── styles/
│   ├── global.css          # CSS variables, typography, utilities
│   ├── layout.css          # Grid, flexbox, responsive layouts
│   └── components.css      # Reusable component styles
│
├── App.jsx                 # Main app with routing
└── main.jsx                # Entry point
```

## 🎯 Routes

| Route | Description |
|-------|-------------|
| `/` | Home page with features overview |
| `/dashboard` | Task manager and Pomodoro timer |
| `/analytics` | Productivity charts and insights |
| `/profile` | User profile settings |
| `*` | 404 Not Found page |

## 💾 Data Persistence

All data is stored in the browser's **LocalStorage**:
- Tasks (title, description, completion status)
- Focus sessions count
- User profile information
- Theme preference (light/dark)

> **Note:** Clearing browser data will reset all stored information.

## 🎨 Color Palette

```css
Primary:    #6366F1 (Indigo)
Secondary:  #22D3EE (Cyan)
Accent:     #F43F5E (Rose)
Background: #F9FAFB (Light) / #111827 (Dark)
```

## 📱 Responsive Breakpoints

- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px

## 🌐 Deployment

This app is ready to deploy on **Vercel** or **Netlify**:

### Vercel
```bash
npm run build
vercel --prod
```

### Netlify
```bash
npm run build
# Deploy the 'dist' folder
```

## 🛠️ Development

```bash
# Run dev server with hot reload
npm run dev

# Lint code
npm run lint

# Build for production
npm run build
```

## 📝 Features in Detail

### Task Manager
- Add tasks with title and optional description
- Mark tasks as complete/incomplete
- Delete tasks
- Real-time stats updates
- Persistent storage

### Pomodoro Timer
- 25-minute countdown timer
- Start, pause, and reset controls
- Circular SVG progress indicator
- Session tracking
- Visual feedback when running

### Analytics
- Task completion progress bars
- Weekly study hours bar chart
- Productivity insights cards
- Focus distribution visualization
- All charts built with pure CSS

### Profile
- Editable user information
- Name, email, course, study goals
- Statistics summary
- Avatar with initials

## 🎓 Learning Resources

This project demonstrates:
- React functional components and hooks
- React Router DOM navigation
- CSS custom properties (variables)
- LocalStorage API
- Responsive design patterns
- Component composition
- State management with useState
- Side effects with useEffect

## 📄 License

MIT License - feel free to use this project for learning or your portfolio!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

**Built with ❤️ for students who want to boost their productivity**