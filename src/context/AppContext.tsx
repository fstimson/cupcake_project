import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AppContextType {
  isCheckoutMode: boolean;
  setIsCheckoutMode: (value: boolean) => void;
  visitorInfo: any;
  setVisitorInfo: (info: any) => void;
  clearVisitorInfo: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [isCheckoutMode, setIsCheckoutMode] = useState(false);
  const [visitorInfo, setVisitorInfo] = useState(null);

  // Check for existing visitor info on app load
  useEffect(() => {
    const storedVisitor = localStorage.getItem('stimson_visitor');
    if (storedVisitor) {
      try {
        const visitorData = JSON.parse(storedVisitor);
        setVisitorInfo(visitorData);
      } catch (error) {
        console.error('Error parsing stored visitor data:', error);
        localStorage.removeItem('stimson_visitor');
      }
    }
  }, []);

  const clearVisitorInfo = () => {
    localStorage.removeItem('stimson_visitor');
    setVisitorInfo(null);
  };

  return (
    <AppContext.Provider value={{ 
      isCheckoutMode, 
      setIsCheckoutMode,
      visitorInfo,
      setVisitorInfo,
      clearVisitorInfo
    }}>
      {children}
    </AppContext.Provider>
  );
};