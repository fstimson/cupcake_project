import React from 'react';
import { MessageCircle } from 'lucide-react';

// Extend the Window interface to include Tawk_API
declare global {
  interface Window {
    Tawk_API?: any;
  }
}

const LiveChatButton: React.FC = () => {
  const openChat = () => {
    if (window.Tawk_API) {
      window.Tawk_API.toggle();
    } else {
      console.log('Tawk.to is not loaded yet');
    }
  };

  return (
    <>
      {/* Your Custom Floating Live Chat Button - Outline Style */}
      <button
        onClick={openChat}
        className="fixed bottom-6 right-6 w-14 h-14 bg-transparent border-2 border-gray-400 text-gray-600 rounded-full shadow-lg hover:border-gray-600 hover:text-gray-800 hover:bg-gray-50 transition-all duration-300 transform hover:scale-110 z-40 flex items-center justify-center group"
        aria-label="Open live chat"
      >
        <MessageCircle size={24} />
        
        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-2 px-3 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
          Live Chat
        </div>
      </button>
    </>
  );
};

export default LiveChatButton;