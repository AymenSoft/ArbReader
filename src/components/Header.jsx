import { Layers } from 'lucide-react';
// Layout.css is imported in parent Layout.jsx, but we can rely on classes being available globally 
// or import it here too. For safety/clarity let's rely on standard cascading since it's a SPA.

const Header = () => {
  return (
    <header className="header-panel">
      <div className="header-brand">
        <div className="header-logo-bg">
          <Layers className="text-white w-6 h-6" />
        </div>
        <span className="header-title">ArbReader</span>
      </div>
      <nav>
        <a 
          href="https://github.com/AymenSoft/ArbReader" 
          target="_blank" 
          rel="noreferrer"
          className="header-nav-link"
        >
          GitHub
        </a>
      </nav>
    </header>
  );
};

export default Header;
