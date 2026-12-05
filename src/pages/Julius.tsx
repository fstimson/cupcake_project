import React from 'react';
import VisitorInfoWrapper from '../components/VisitorInfoWrapper';

const Julius: React.FC = () => {
  return (
    <VisitorInfoWrapper>
      <div className="bg-white">
        {/* Content starts with proper spacing for fixed header */}
        <div>
          {/* Julius Video - FIXED: Updated with correct video URL */}
          <div className="py-4 px-8 lg:px-20">
            <div className="max-w-6xl mx-auto">
              <div className="relative bg-white rounded-lg shadow-xl overflow-hidden">
                <div style={{ padding: '56.25% 0 0 0', position: 'relative' }}>
                  <iframe 
                    src="https://player.vimeo.com/video/1095432812?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479" 
                    frameBorder="0" 
                    allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" 
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                    title="combine julius tour"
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

export default Julius;