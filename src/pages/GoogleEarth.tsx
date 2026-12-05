import React from 'react';
import VisitorInfoWrapper from '../components/VisitorInfoWrapper';

const GoogleEarth: React.FC = () => {
  return (
    <VisitorInfoWrapper>
      <div className="bg-white">
        {/* Content starts immediately after header */}
        <div className="pt-8">
          {/* Video Section */}
          <div className="py-12 px-8 lg:px-20">
            <div className="max-w-6xl mx-auto">
              <div className="relative bg-white rounded-lg shadow-xl overflow-hidden">
                <div className="aspect-video w-full">
                  <iframe 
                    src="https://player.vimeo.com/video/1049406328?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479" 
                    width="100%" 
                    height="100%" 
                    frameBorder="0" 
                    allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" 
                    title="Google Earth Tour"
                    className="w-full h-full"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Use Cases */}
          <div className="py-20 px-8 lg:px-20">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-gray-800 text-2xl font-light tracking-[4px] mb-4">USE CASES</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div className="pl-6">
                    <h3 className="text-gray-800 text-lg font-light tracking-[2px] mb-2">URBAN PLANNING</h3>
                    <p className="text-gray-500 text-sm font-light leading-relaxed">
                      Visualize development projects, analyze population density, and optimize infrastructure planning with comprehensive geospatial data.
                    </p>
                  </div>
                  
                  <div className="pl-6">
                    <h3 className="text-gray-800 text-lg font-light tracking-[2px] mb-2">ENVIRONMENTAL MONITORING</h3>
                    <p className="text-gray-500 text-sm font-light leading-relaxed">
                      Track environmental changes, monitor natural resources, and assess the impact of climate change on specific regions.
                    </p>
                  </div>
                </div>
                
                <div className="space-y-8">
                  <div className="pl-6">
                    <h3 className="text-gray-800 text-lg font-light tracking-[2px] mb-2">ASSET MANAGEMENT</h3>
                    <p className="text-gray-500 text-sm font-light leading-relaxed">
                      Manage and track physical assets across multiple locations with precise geographic positioning and real-time updates.
                    </p>
                  </div>
                  
                  <div className="pl-6">
                    <h3 className="text-gray-800 text-lg font-light tracking-[2px] mb-2">RISK ASSESSMENT</h3>
                    <p className="text-gray-500 text-sm font-light leading-relaxed">
                      Identify potential risks, analyze disaster zones, and create emergency response plans using detailed geographic intelligence.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </VisitorInfoWrapper>
  );
};

export default GoogleEarth;