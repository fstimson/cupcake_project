import React from 'react';
import { Link } from 'react-router-dom';

const ExecutiveWhiteboards: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Simple Header with Home Link Only */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
        <div className="text-center py-8">
          <div className="text-gray-700 text-5xl font-light tracking-[8px] mb-4">
            THE STIMSON
          </div>
          <nav className="px-8 py-2">
            <Link
              to="/"
              className="text-xs font-light uppercase tracking-[3px] py-2 text-gray-500 opacity-80 hover:text-gray-900 hover:opacity-100 transition-all duration-300"
            >
              Home
            </Link>
          </nav>
        </div>
      </div>

      {/* Executive Whiteboards HTML File */}
      <div className="w-full" style={{ height: '100vh', paddingTop: '140px' }}>
        <iframe
          src="/all_three_whiteboards.html"
          title="Executive Interview Whiteboards"
          className="w-full h-full border-0"
        />
      </div>

      {/* Fixed PDF Icons - Bottom Right Stack */}
      <div className="fixed bottom-5 right-5 flex flex-col gap-3 z-50">
        {/* Executive PDF Icon */}
        <a
          href="/executive Copy.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-transparent hover:scale-110 transition-transform duration-300"
          title="Executive PDF"
        >
          <img
            src="/pdf.png"
            alt="Executive PDF"
            className="w-12 h-12"
          />
        </a>

        {/* Inventory PDF Icon */}
        <a
          href="/Inventory.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-transparent hover:scale-110 transition-transform duration-300"
          title="Inventory PDF"
        >
          <img
            src="/pdf.png"
            alt="Inventory PDF"
            className="w-12 h-12"
          />
        </a>
      </div>
    </div>
  );
};

export default ExecutiveWhiteboards;