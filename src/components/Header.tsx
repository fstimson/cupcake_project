import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

// Track page visits
const trackVisit = () => {
  const visitCount = localStorage.getItem('stimson_visit_count') || '0';
  const newCount = parseInt(visitCount) + 1;
  localStorage.setItem('stimson_visit_count', newCount.toString());
};

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { isCheckoutMode, visitorInfo, clearVisitorInfo } = useAppContext();

  // Track visit on first load
  React.useEffect(() => {
    trackVisit();
  }, []);
  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Introduction', href: '/introduction' },
    { name: 'Power BI', href: '/powerbi' },
    { name: 'Google Earth', href: '/google-earth' },
    { name: 'Julius', href: '/julius' },
    { name: 'Blue Nile', href: '/blue-nile' },
    { name: 'Data', href: '/data' },
    { name: 'Plans', href: '/plans' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Terms', href: '/terms-privacy' },
  ];

  // Get page title for banner
  const getPageTitle = () => {
    if (location.pathname === '/') return null; // No banner for home page
    if (location.pathname === '/about') return null; // No banner for about page
    if (location.pathname === '/introduction') return null; // No banner for introduction page
    if (location.pathname === '/whiteboards') return null; // No banner for whiteboards page
    if (location.pathname === '/blue-nile') return null; // No banner for blue nile page
    if (location.pathname === '/data') return null; // No banner for data page

    // Special case: if we're on plans page but in checkout mode, show PAYMENT
    if (location.pathname === '/plans' && isCheckoutMode) return 'PAYMENT';

    if (location.pathname === '/powerbi') return 'POWER BI TOUR AND DASHBOARD';
    if (location.pathname === '/google-earth') return 'GOOGLE EARTH';
    if (location.pathname === '/julius') return 'JULIUS';
    if (location.pathname === '/blue-nile') return 'BLUE NILE';
    if (location.pathname === '/plans') return 'PLANS';
    if (location.pathname === '/services') return 'SERVICES';
    if (location.pathname === '/contact') return 'CONTACT';
    if (location.pathname === '/login') return 'LOGIN';
    if (location.pathname === '/terms-privacy') return 'TERMS & PRIVACY';

    const currentPage = navigation.find(item => item.href === location.pathname);
    return currentPage?.name.toUpperCase() || '';
  };

  const pageTitle = getPageTitle();
  const isHomePage = location.pathname === '/';

  const handleClearInfo = () => {
    clearVisitorInfo();
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white fixed top-0 left-0 right-0 z-50 shadow-sm">
      {/* Header content with conditional bottom padding */}
      <div className={`text-center ${isHomePage ? 'py-8' : 'pt-8 pb-0'}`}>
        {/* Logo Section with conditional bottom margin */}
        <div className={`text-gray-700 text-5xl font-light tracking-[8px] ${isHomePage ? 'mb-4' : 'mb-1'}`}>
          THE STIMSON
        </div>
        
        {/* Desktop Navigation with 10% reduced spacing */}
        <div className="hidden md:block px-8 py-2">
          <nav className="flex flex-wrap justify-between items-center max-w-5xl mx-auto">
            {navigation.map((item) => {
              const isCurrentPage = location.pathname === item.href;

              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`text-xs font-light uppercase tracking-[3px] py-2 transition-all duration-300 whitespace-nowrap ${
                    isCurrentPage
                      ? 'text-gray-900 opacity-100'
                      : 'text-gray-500 opacity-80 hover:text-gray-900 hover:opacity-100'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            {/* Clear Info Button - Only show when visitor info exists */}
            {visitorInfo && (
              <button
                onClick={handleClearInfo}
                className="text-xs font-light uppercase tracking-[3px] py-2 text-gray-500 opacity-80 hover:text-gray-900 hover:opacity-100 transition-all duration-300 flex items-center whitespace-nowrap"
              >
                <User size={12} className="mr-1" />
                Clear Info
              </button>
            )}
          </nav>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-gray-700 hover:text-gray-900 transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          {isMenuOpen && (
            <nav className="absolute top-full left-0 w-full bg-white z-50 shadow-lg">
              <div className="py-4 space-y-2">
                {navigation.map((item) => {
                  const isCurrentPage = location.pathname === item.href;
                  
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`block py-3 px-6 text-xs font-light uppercase tracking-[3px] transition-all duration-300 ${
                        isCurrentPage
                          ? 'text-gray-900 bg-gray-50'
                          : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}
                
                {/* Mobile Clear Info Button - Only show when visitor info exists */}
                {visitorInfo && (
                  <button
                    onClick={handleClearInfo}
                    className="w-full text-left py-3 px-6 text-xs font-light uppercase tracking-[3px] text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-all duration-300"
                  >
                    <User size={12} className="inline mr-2" />
                    Clear Info
                  </button>
                )}
              </div>
            </nav>
          )}
        </div>
      </div>

      {/* White Banner - Only show on non-home pages with zero top margin */}
      {!isHomePage && pageTitle && (
        <div className="bg-white py-3 mt-0">
          <div className="text-center">
            <h1 className="text-gray-600 text-2xl font-light tracking-[4px]">{pageTitle}</h1>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;