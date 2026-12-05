import React, { useEffect, useState } from 'react';
import { Calendar, Globe, Code, Database, Shield, Clock, ExternalLink } from 'lucide-react';

const WebsiteInfo: React.FC = () => {
  const [websiteStats, setWebsiteStats] = useState({
    totalFiles: 0,
    totalLines: 0,
    technologies: [],
    features: []
  });

  useEffect(() => {
    // Calculate website statistics
    const calculateStats = () => {
      const technologies = [
        'React 18.3.1',
        'TypeScript 5.5.3',
        'Tailwind CSS 3.4.1',
        'Vite 5.4.2',
        'React Router 6.20.1',
        'Lucide React 0.344.0'
      ];

      const features = [
        'Professional Business Intelligence Showcase',
        'Interactive Power BI Dashboard Integration',
        'AI Assistant (Julius) with Vimeo Integration',
        'Google Earth Visualization',
        'Visitor Information System with Local Storage',
        'Admin Dashboard with Analytics',
        'Payment Processing (Square Integration)',
        'Live Chat Integration (Tawk.to)',
        'Responsive Design with Mobile Support',
        'Custom Domain (thestimson.com)',
        'SSL Security and CDN',
        'Contact Form with Professional Styling'
      ];

      setWebsiteStats({
        totalFiles: 25, // Approximate based on project structure
        totalLines: 3000, // Approximate based on visible code
        technologies,
        features
      });
    };

    calculateStats();
  }, []);

  const externalResources = [
    {
      name: 'Domain Registration Lookup',
      url: 'https://who.is/whois/thestimson.com',
      description: 'Check when thestimson.com was registered'
    },
    {
      name: 'Netlify Hosting Dashboard',
      url: 'https://app.netlify.com',
      description: 'View deployment history and site analytics'
    },
    {
      name: 'Website Archive (Wayback Machine)',
      url: 'https://web.archive.org/web/*/thestimson.com',
      description: 'See historical versions of your website'
    }
  ];

  return (
    <div className="bg-white">
      <div className="pt-8">
        <div className="py-12 px-8 lg:px-20">
          <div className="max-w-6xl mx-auto">
            
            {/* Header */}
            <div className="text-center mb-12">
              <h2 className="text-gray-800 text-2xl font-light tracking-[4px] mb-4">WEBSITE INFORMATION</h2>
              <p className="text-gray-500 text-sm font-light max-w-2xl mx-auto leading-relaxed">
                Comprehensive details about THE STIMSON website development, technology stack, and creation timeline
              </p>
            </div>

            {/* Technical Specifications */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
              <div className="bg-gray-50 p-8 border border-gray-200">
                <div className="flex items-center mb-6">
                  <Code size={24} className="text-gray-600 mr-3" />
                  <h3 className="text-gray-800 text-lg font-light tracking-[2px]">TECHNOLOGY STACK</h3>
                </div>
                
                <div className="space-y-3">
                  {websiteStats.technologies.map((tech, index) => (
                    <div key={index} className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-gray-600 rounded-full mr-3"></div>
                      <span className="text-gray-700">{tech}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 p-8 border border-gray-200">
                <div className="flex items-center mb-6">
                  <Database size={24} className="text-gray-600 mr-3" />
                  <h3 className="text-gray-800 text-lg font-light tracking-[2px]">PROJECT STATISTICS</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Total Files:</span>
                    <span className="text-gray-800 font-medium">{websiteStats.totalFiles}+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Lines of Code:</span>
                    <span className="text-gray-800 font-medium">{websiteStats.totalLines.toLocaleString()}+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Build System:</span>
                    <span className="text-gray-800 font-medium">Vite + ESLint</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Hosting:</span>
                    <span className="text-gray-800 font-medium">Bolt Hosting (Netlify)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Features List */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Shield size={24} className="text-gray-600 mr-3" />
                <h3 className="text-gray-800 text-lg font-light tracking-[2px]">IMPLEMENTED FEATURES</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {websiteStats.features.map((feature, index) => (
                  <div key={index} className="flex items-start text-sm">
                    <div className="w-2 h-2 bg-green-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline Investigation Tools */}
            <div className="bg-blue-50 border border-blue-200 p-8 rounded-lg mb-12">
              <div className="flex items-center mb-6">
                <Clock size={24} className="text-blue-600 mr-3" />
                <h3 className="text-blue-800 text-lg font-light tracking-[2px]">TIMELINE INVESTIGATION TOOLS</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {externalResources.map((resource, index) => (
                  <div key={index} className="bg-white p-4 border border-blue-200 rounded">
                    <h4 className="text-blue-800 text-sm font-medium mb-2 flex items-center">
                      <ExternalLink size={14} className="mr-2" />
                      {resource.name}
                    </h4>
                    <p className="text-blue-700 text-xs mb-3">{resource.description}</p>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-3 py-1 bg-blue-600 text-white text-xs tracking-[1px] uppercase hover:bg-blue-700 transition-colors duration-300"
                    >
                      Check Now
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Current Status */}
            <div className="text-center">
              <div className="bg-gray-50 p-6 border border-gray-200 inline-block">
                <div className="flex items-center justify-center mb-4">
                  <Globe size={24} className="text-green-600 mr-3" />
                  <h3 className="text-gray-800 text-lg font-light tracking-[2px]">CURRENT STATUS</h3>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-gray-700">Website is LIVE at thestimson.com</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-gray-700">SSL Certificate Active</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-gray-700">Analytics Tracking Enabled</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-gray-700">Professional Business Intelligence Platform</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebsiteInfo;