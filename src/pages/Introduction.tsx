import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Bot, Globe, Shield } from 'lucide-react';
import VisitorInfoWrapper from '../components/VisitorInfoWrapper';

const Introduction: React.FC = () => {
  return (
    <VisitorInfoWrapper>
      <div className="bg-white">
        {/* Content starts immediately after header */}
        <div className="pt-2">
          {/* Welcome Section - Moved up, reduced spacing by 70% */}
          <div className="py-6 px-8 lg:px-20">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-gray-800 text-3xl font-light tracking-[4px] mb-4">WELCOME TO YOUR NEW DATA HOME</h2>
              <p className="text-gray-500 text-lg font-light leading-relaxed">
                I am excited to show you around this place, created specifically for Trade Block. Here, all those shipping numbers are converted into scorecards and grades. You have never seen your information like this before.
              </p>
            </div>
          </div>

          {/* Power BI Living Room Section - Reduced spacing to Power BI by 90% */}
          <div className="py-2 px-8 lg:px-20" style={{ marginBottom: '15px' }}>
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-4">
                  <div className="flex items-center mb-4">
                    <div className="w-16 h-16 bg-gray-200 border border-gray-300 rounded-full flex items-center justify-center mr-4">
                      <BarChart3 size={28} className="text-gray-600" />
                    </div>
                    <h3 className="text-gray-800 text-2xl font-light tracking-[3px]">YOUR POWER BI LIVING ROOM</h3>
                  </div>
                  
                  <p className="text-gray-500 text-lg font-light leading-relaxed mb-6">
                    This is where the magic happens - your main dashboard with every piece of shipping data from May 2023 to the current week. This is a lot to take in, but with beautiful, easy-to-understand visuals, it becomes clear.
                  </p>
                  
                  <Link
                    to="/power-bi"
                    className="inline-block px-6 py-3 border border-gray-300 bg-transparent text-gray-700 text-sm font-light tracking-[2px] uppercase transition-all duration-300 hover:bg-gray-100 hover:border-gray-600 hover:text-gray-900"
                  >
                    View Power BI Dashboard
                  </Link>
                </div>
                
                <div className="bg-white p-4 shadow-lg border border-gray-200">
                  <div className="w-full">
                    <img
                      src="https://i.ibb.co/nMCFvh8s/cover-page-power-bi.png"
                      alt="Shipments of Trades Dashboard - Power BI"
                      className="w-full h-auto object-contain rounded-lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* AI Assistant Section - 15px spacing with Julius image - FIXED */}
          <div className="py-2 px-8 lg:px-20" style={{ marginBottom: '15px' }}>
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="bg-white p-4 shadow-lg border border-gray-200">
                  <div className="w-full">
                    {/* FIXED: Julius AI interface image */}
                    <img
                      src="https://i.ibb.co/7NBPwVzs/juluis-web-site-image.png"
                      alt="Julius AI Assistant Interface"
                      className="w-full h-auto object-contain rounded-lg"
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center mb-4">
                    <div className="w-16 h-16 bg-gray-200 border border-gray-300 rounded-full flex items-center justify-center mr-4">
                      <Bot size={28} className="text-gray-600" />
                    </div>
                    <h3 className="text-gray-800 text-2xl font-light tracking-[3px]">MEET JULIUS, YOUR AI ASSISTANT</h3>
                  </div>
                  
                  <p className="text-gray-500 text-lg font-light leading-relaxed mb-6">
                    Julius is your personal AI data analyst. Ask him anything about your shipping data, and he'll provide insights, create visualizations, and help you understand patterns in your business. He's available 24/7 to answer your questions and generate custom reports.
                  </p>
                  
                  <Link
                    to="/julius"
                    className="inline-block px-6 py-3 border border-gray-300 bg-transparent text-gray-700 text-sm font-light tracking-[2px] uppercase transition-all duration-300 hover:bg-gray-100 hover:border-gray-600 hover:text-gray-900"
                  >
                    Chat with Julius
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Google Earth Section - FIXED */}
          <div className="py-2 px-8 lg:px-20" style={{ marginBottom: '15px' }}>
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-4">
                  <div className="flex items-center mb-4">
                    <div className="w-16 h-16 bg-gray-200 border border-gray-300 rounded-full flex items-center justify-center mr-4">
                      <Globe size={28} className="text-gray-600" />
                    </div>
                    <h3 className="text-gray-800 text-2xl font-light tracking-[3px]">GOOGLE EARTH VISUALIZATION</h3>
                  </div>
                  
                  <p className="text-gray-500 text-lg font-light leading-relaxed mb-6">
                    See your shipping routes come to life with our Google Earth integration. Track your cargo across the globe with real-time visualization of your shipping lanes, ports, and delivery destinations. Geography meets logistics in a powerful visual experience.
                  </p>
                  
                  <Link
                    to="/google-earth"
                    className="inline-block px-6 py-3 border border-gray-300 bg-transparent text-gray-700 text-sm font-light tracking-[2px] uppercase transition-all duration-300 hover:bg-gray-100 hover:border-gray-600 hover:text-gray-900"
                  >
                    Explore Google Earth
                  </Link>
                </div>
                
                <div className="bg-white p-4 shadow-lg border border-gray-200">
                  <div className="w-full">
                    {/* FIXED: Google Earth visualization image */}
                    <img
                      src="https://i.ibb.co/ch5BWpgb/google-earth-geoawesomeness.jpg"
                      alt="Google Earth Shipping Visualization"
                      className="w-full h-auto object-contain rounded-lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enterprise Security Section - FIXED: Removed unwanted image */}
          <div className="py-2 px-8 lg:px-20" style={{ marginBottom: '15px' }}>
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-1 gap-16 items-center">
                {/* REMOVED: Unwanted decorative image */}
                
                <div className="space-y-4">
                  <div className="flex items-center mb-4">
                    <div className="w-16 h-16 bg-gray-200 border border-gray-300 rounded-full flex items-center justify-center mr-4">
                      <Shield size={28} className="text-gray-600" />
                    </div>
                    <h3 className="text-gray-800 text-2xl font-light tracking-[3px]">ENTERPRISE-GRADE SECURITY</h3>
                  </div>
                  
                  <p className="text-gray-500 text-lg font-light leading-relaxed">
                    Your data is protected with bank-level security. We use advanced encryption, secure cloud infrastructure, and strict access controls to ensure your shipping information remains confidential and protected at all times.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </VisitorInfoWrapper>
  );
};

export default Introduction;