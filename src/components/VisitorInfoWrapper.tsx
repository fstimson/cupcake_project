import React from 'react';

interface VisitorInfoWrapperProps {
  children: React.ReactNode;
}

const VisitorInfoWrapper: React.FC<VisitorInfoWrapperProps> = ({ children }) => {
  return <>{children}</>;
};

export default VisitorInfoWrapper;