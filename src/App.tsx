import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard.tsx';
import GoalsPage from './pages/GoalsPage.tsx';
import StudyPage from './pages/StudyPage.tsx';
import { AppProvider } from './context/AppContext.tsx';

function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <AppProvider>
      <BrowserRouter>
        <div className="App min-h-screen bg-[var(--bg-color)] text-[var(--text-primary)] transition-colors duration-300">
          <Routes>
            <Route path="/" element={<Dashboard isDark={isDark} toggleTheme={toggleTheme} />} />
            <Route path="/goals" element={<GoalsPage />} />
            <Route path="/study" element={<StudyPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
