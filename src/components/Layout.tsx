import React from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import LiveChatButton from './LiveChatButton';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const headerHeight = isHomePage ? 'pt-44' : location.pathname === '/data' ? 'pt-28' : 'pt-56';

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className={`flex-1 ${headerHeight}`}>
        {children}
      </main>
      <Footer />
      <LiveChatButton />
    </div>
  );
};

export default Layout;