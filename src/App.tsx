import { useEffect } from 'react';
import { HashRouter, NavLink, Route, Routes } from 'react-router-dom';
import { BoardPage } from './pages/BoardPage';
import { StatsPage } from './pages/StatsPage';
import { useTheme } from './store/theme';

export function App() {
  const { theme, toggle } = useTheme();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <HashRouter>
      <header className="topbar">
        <h1>Flowboard</h1>
        <nav>
          <NavLink to="/" end>
            看板
          </NavLink>
          <NavLink to="/stats">统计</NavLink>
        </nav>
        <button type="button" onClick={toggle} aria-label="切换主题">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<BoardPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="*" element={<p>页面不存在</p>} />
        </Routes>
      </main>
      <footer className="footer">build {__APP_VERSION__}</footer>
    </HashRouter>
  );
}
