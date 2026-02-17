import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ThemeToggle from './components/ThemeToggle';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';
import './styles/global.css';
import './styles/layout.css';
import './styles/components.css';

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <Router>
      <div className="app-layout">
        <Routes>
          {/* Home route - no sidebar */}
          <Route path="/" element={
            <>
              <Navbar showSidebarToggle={false} />
              <Home />
              <ThemeToggle />
            </>
          } />

          {/* Dashboard routes - with sidebar */}
          <Route path="/dashboard" element={
            <>
              <Navbar onToggleSidebar={toggleSidebar} showSidebarToggle={true} />
              <div className="dashboard-layout">
                <Sidebar isCollapsed={sidebarCollapsed} />
                <Dashboard />
              </div>
              <ThemeToggle />
            </>
          } />

          <Route path="/analytics" element={
            <>
              <Navbar onToggleSidebar={toggleSidebar} showSidebarToggle={true} />
              <div className="dashboard-layout">
                <Sidebar isCollapsed={sidebarCollapsed} />
                <Analytics />
              </div>
              <ThemeToggle />
            </>
          } />

          <Route path="/profile" element={
            <>
              <Navbar onToggleSidebar={toggleSidebar} showSidebarToggle={true} />
              <div className="dashboard-layout">
                <Sidebar isCollapsed={sidebarCollapsed} />
                <Profile />
              </div>
              <ThemeToggle />
            </>
          } />

          {/* 404 route */}
          <Route path="*" element={
            <>
              <Navbar showSidebarToggle={false} />
              <NotFound />
              <ThemeToggle />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
