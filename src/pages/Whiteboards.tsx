import React from 'react';

const Whiteboards: React.FC = () => {
  return (
    <div style={{
      margin: 0,
      padding: 0,
      minHeight: '100vh',
      overflow: 'hidden',
      background: '#2c2c2c'
    }}>
      <iframe
        src="/all_three_whiteboards.html"
        style={{
          width: '100%',
          height: 'calc(100vh - 150px)',
          border: 'none',
          display: 'block'
        }}
        title="Executive Whiteboards"
      />
    </div>
  );
};

export default Whiteboards;
