import Header from './Header';
import Footer from './Footer';
import './Layout.css';

const Layout = ({ children }) => {
  return (
    <div className="layout-wrapper">
      <Header />
      <main className="layout-main">
        {children}
      </main>
      <Footer />
      
      {/* Background Ambience */}
      <div className="layout-ambience">
        <div className="ambience-orb ambience-orb-1"></div>
        <div className="ambience-orb ambience-orb-2"></div>
      </div>
    </div>
  );
};

export default Layout;
