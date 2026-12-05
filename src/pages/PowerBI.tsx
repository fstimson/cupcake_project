import React from 'react';
import VisitorInfoWrapper from '../components/VisitorInfoWrapper';

const PowerBI: React.FC = () => {
  return (
    <VisitorInfoWrapper>
      <div className="bg-white">
        {/* Content starts with proper spacing for fixed header */}
        <div>
          {/* Power BI Tour Video - FIXED: Same container width as dashboard */}
          <div className="py-4 px-8 lg:px-20">
            <div className="max-w-6xl mx-auto">
              <div className="relative bg-white rounded-lg shadow-xl overflow-hidden">
                <div style={{ padding: '56.25% 0 0 0', position: 'relative' }}>
                  <iframe 
                    src="https://player.vimeo.com/video/1095420963?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479" 
                    frameBorder="0" 
                    allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" 
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                    title="Power BI Tour"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Live Power BI Dashboard - FIXED: Same container width and spacing */}
          <div className="py-8 px-8 lg:px-20">
            <div className="max-w-6xl mx-auto">
              {/* Responsive iframe container - FIXED: Same styling as video */}
              <div className="relative bg-white rounded-lg shadow-xl overflow-hidden">
                <div className="w-full relative" style={{ paddingBottom: '56.25%' /* Standard 16:9 aspect ratio to match video */ }}>
                  <iframe 
                    title="TradeBlock -6" 
                    src="https://app.powerbi.com/view?r=eyJrIjoiN2ZjYzJkZmQtOTczMS00ZWFjLTkwMzktNDI0ZTY5MTBhM2Q1IiwidCI6ImYzMWNmYjQ3LThkNmItNGZjNS04MTMyLWNlZjVmNWUyMWE4ZCIsImMiOjN9&fitToWidth=true&autoFit=true&chromeless=1"
                    frameBorder="0" 
                    allowFullScreen={true}
                    className="absolute top-0 left-0 w-full h-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </VisitorInfoWrapper>
  );
};

export default PowerBI;
