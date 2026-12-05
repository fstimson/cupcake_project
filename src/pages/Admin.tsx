import React, { useState, useEffect } from 'react';
import { Users, Download, Mail, Calendar, Building, Phone, Trash2 } from 'lucide-react';

interface VisitorRecord {
  name: string;
  email: string;
  company: string;
  phone: string;
  timestamp: string;
  sessionId: string;
}

const Admin: React.FC = () => {
  const [visitors, setVisitors] = useState<VisitorRecord[]>([]);
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [analytics, setAnalytics] = useState({
    totalVisits: 0,
    registeredVisitors: 0,
    conversionRate: 0
  });
  const [developmentInfo, setDevelopmentInfo] = useState({
    buildDate: '',
    lastModified: '',
    version: '',
    technology: 'React + TypeScript + Tailwind CSS',
    hostingProvider: 'Bolt Hosting (Netlify)',
    domain: 'thestimson.com'
  });

  // Simple password protection - you can change this password
  const ADMIN_PASSWORD = 'stimson2025';

  useEffect(() => {
    if (isAuthenticated) {
      loadVisitorData();
      loadAnalytics();
      loadDevelopmentInfo();
    }
  }, [isAuthenticated]);

  const loadDevelopmentInfo = () => {
    // Get build/deployment information
    const buildDate = new Date().toISOString().split('T')[0]; // Current date as approximation
    const lastModified = localStorage.getItem('last_site_update') || buildDate;
    
    setDevelopmentInfo(prev => ({
      ...prev,
      buildDate,
      lastModified,
      version: '2025.1.0' // Version based on copyright year
    }));
  };
  const loadAnalytics = () => {
    // Get page visit count (this would come from analytics service in production)
    const visitCount = localStorage.getItem('stimson_visit_count') || '0';
    const totalVisits = parseInt(visitCount);
    
    // Calculate conversion rate
    const registeredVisitors = visitors.length;
    const conversionRate = totalVisits > 0 ? (registeredVisitors / totalVisits * 100) : 0;
    
    setAnalytics({
      totalVisits,
      registeredVisitors,
      conversionRate: parseFloat(conversionRate.toFixed(1))
    });
  };

  // Update analytics when visitors change
  useEffect(() => {
    if (isAuthenticated) {
      loadAnalytics();
    }
  }, [visitors, isAuthenticated]);
  const loadVisitorData = () => {
    // In a real application, this would come from a database
    // For now, we'll check localStorage for any stored visitor data
    const storedVisitors = [];
    
    // Check current visitor
    const currentVisitor = localStorage.getItem('stimson_visitor');
    if (currentVisitor) {
      try {
        storedVisitors.push(JSON.parse(currentVisitor));
      } catch (error) {
        console.error('Error parsing visitor data:', error);
      }
    }

    // Check for any additional visitor logs (this would be expanded in a real system)
    const visitorLogs = localStorage.getItem('stimson_visitor_logs');
    if (visitorLogs) {
      try {
        const logs = JSON.parse(visitorLogs);
        storedVisitors.push(...logs);
      } catch (error) {
        console.error('Error parsing visitor logs:', error);
      }
    }

    setVisitors(storedVisitors);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect password');
    }
  };

  const exportToCSV = () => {
    if (visitors.length === 0) {
      alert('No visitor data to export');
      return;
    }

    const csvContent = [
      'Name,Email,Company,Phone,Date,Session ID',
      ...visitors.map(visitor => 
        `"${visitor.name}","${visitor.email}","${visitor.company || ''}","${visitor.phone || ''}","${new Date(visitor.timestamp).toLocaleString()}","${visitor.sessionId}"`
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `stimson-visitors-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const clearAllData = () => {
    if (confirm('Are you sure you want to clear all visitor data? This cannot be undone.')) {
      localStorage.removeItem('stimson_visitor');
      localStorage.removeItem('stimson_visitor_logs');
      setVisitors([]);
    }
  };

  const sendTestEmail = () => {
    // In a real application, this would send an actual email
    alert('Email notification system would be implemented here. Currently showing console logs.');
    console.log('Test email sent to fstimson@thestimson.com');
  };

  if (!isAuthenticated) {
    return (
      <div className="bg-white min-h-screen">
        <div className="py-20 px-8 lg:px-20">
          <div className="max-w-md mx-auto">
            <div className="bg-white border border-gray-200 p-8 shadow-lg">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users size={32} className="text-gray-600" />
                </div>
                <h2 className="text-gray-800 text-xl font-light tracking-[3px]">ADMIN ACCESS</h2>
                <p className="text-gray-500 text-sm font-light mt-2">Enter password to view visitor logs</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-light text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full p-3 border border-gray-300 focus:border-gray-600 focus:outline-none text-sm"
                      placeholder="Enter admin password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm"
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gray-600 text-white text-sm font-light tracking-[2px] uppercase hover:bg-gray-700 transition-colors duration-300"
                >
                  Access Dashboard
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-xs text-gray-500">
                  Default password: <code className="bg-gray-100 px-2 py-1 rounded">stimson2025</code>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="py-12 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-gray-800 text-2xl font-light tracking-[4px] mb-2">VISITOR DASHBOARD</h1>
              <p className="text-gray-500 text-sm font-light">
                Registered Visitors: <span className="font-medium">{visitors.length}</span>
              </p>
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={exportToCSV}
                className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 text-sm font-light tracking-[1px] uppercase hover:bg-gray-50 transition-colors duration-300"
                disabled={visitors.length === 0}
              >
                <Download size={16} className="mr-2" />
                Export CSV
              </button>
              
              <button
                onClick={sendTestEmail}
                className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 text-sm font-light tracking-[1px] uppercase hover:bg-gray-50 transition-colors duration-300"
              >
                <Mail size={16} className="mr-2" />
                Test Email
              </button>
              
              <button
                onClick={clearAllData}
                className="flex items-center px-4 py-2 bg-red-600 text-white text-sm font-light tracking-[1px] uppercase hover:bg-red-700 transition-colors duration-300"
              >
                <Trash2 size={16} className="mr-2" />
                Clear All
              </button>
            </div>
          </div>

          {/* Analytics Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gray-50 p-6 border border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-light text-gray-800 mb-1">{analytics.totalVisits}</div>
                <div className="text-sm text-gray-500 tracking-[1px] uppercase">Total Visits</div>
                <div className="text-xs text-gray-400 mt-1">People who visited the site</div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-6 border border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-light text-gray-800 mb-1">{visitors.length}</div>
                <div className="text-sm text-gray-500 tracking-[1px] uppercase">Registrations</div>
                <div className="text-xs text-gray-400 mt-1">People who filled out the form</div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-6 border border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-light text-gray-800 mb-1">{analytics.conversionRate}%</div>
                <div className="text-sm text-gray-500 tracking-[1px] uppercase">Conversion Rate</div>
                <div className="text-xs text-gray-400 mt-1">Visits that became registrations</div>
              </div>
            </div>
          </div>
          {/* Visitor List */}
          {visitors.length === 0 ? (
            <div className="text-center py-12">
              <Users size={64} className="text-gray-300 mx-auto mb-4" />
              <h3 className="text-gray-500 text-lg font-light tracking-[2px] mb-2">NO REGISTRATIONS YET</h3>
              <p className="text-gray-400 text-sm font-light">
                You've had {analytics.totalVisits} visits, but no one has registered yet.<br/>
                Registration happens when someone fills out the visitor information form.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {visitors.map((visitor, index) => (
                <div key={index} className="bg-white border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    
                    {/* Name & Email */}
                    <div>
                      <div className="flex items-center mb-2">
                        <Users size={16} className="text-gray-400 mr-2" />
                        <h3 className="text-gray-800 font-medium">{visitor.name}</h3>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Mail size={14} className="text-gray-400 mr-2" />
                        <a href={`mailto:${visitor.email}`} className="hover:text-gray-800">
                          {visitor.email}
                        </a>
                      </div>
                    </div>

                    {/* Company */}
                    <div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Building size={14} className="text-gray-400 mr-2" />
                        <span>{visitor.company || 'Not provided'}</span>
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Phone size={14} className="text-gray-400 mr-2" />
                        <span>{visitor.phone || 'Not provided'}</span>
                      </div>
                    </div>

                    {/* Date */}
                    <div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar size={14} className="text-gray-400 mr-2" />
                        <span>{new Date(visitor.timestamp).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Session ID */}
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <span className="text-xs text-gray-400">
                      Session: {visitor.sessionId}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Instructions */}
          <div className="mt-12 bg-gray-50 p-6 border border-gray-200">
            <h3 className="text-gray-800 text-lg font-light tracking-[2px] mb-4">HOW TO VIEW VISITOR LOGS</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• <strong>Visits vs Registrations:</strong> Visits = people browsing, Registrations = people who filled out the form</p>
              <p>• <strong>Current System:</strong> Registration data is stored locally in browser storage</p>
              <p>• <strong>Real-time Monitoring:</strong> Check this page regularly for new visitors</p>
              <p>• <strong>Export Data:</strong> Use the "Export CSV" button to download registration information</p>
              <p>• <strong>Email Notifications:</strong> Contact your developer to set up automated email alerts</p>
              <p>• <strong>Access URL:</strong> <code className="bg-white px-2 py-1 rounded">thestimson.com/admin</code></p>
            </div>
          </div>

          {/* Development & Website Information */}
          <div className="mt-8 bg-white border border-gray-200 p-6">
            <h3 className="text-gray-800 text-lg font-light tracking-[2px] mb-6">WEBSITE DEVELOPMENT INFORMATION</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-gray-700 text-sm font-medium tracking-[1px] uppercase border-b border-gray-200 pb-2">Technical Details</h4>
                
                <div className="space-y-3 text-sm">
                  <div className="flex items-start justify-between">
                    <span className="text-gray-600 flex items-center">
                      <Code size={14} className="mr-2" />
                      Technology Stack:
                    </span>
                    <span className="text-gray-800 text-right">{developmentInfo.technology}</span>
                  </div>
                  
                  <div className="flex items-start justify-between">
                    <span className="text-gray-600 flex items-center">
                      <Globe size={14} className="mr-2" />
                      Hosting Provider:
                    </span>
                    <span className="text-gray-800 text-right">{developmentInfo.hostingProvider}</span>
                  </div>
                  
                  <div className="flex items-start justify-between">
                    <span className="text-gray-600 flex items-center">
                      <Globe size={14} className="mr-2" />
                      Domain:
                    </span>
                    <span className="text-gray-800 text-right">{developmentInfo.domain}</span>
                  </div>
                  
                  <div className="flex items-start justify-between">
                    <span className="text-gray-600 flex items-center">
                      <Info size={14} className="mr-2" />
                      Version:
                    </span>
                    <span className="text-gray-800 text-right">{developmentInfo.version}</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h4 className="text-gray-700 text-sm font-medium tracking-[1px] uppercase border-b border-gray-200 pb-2">Timeline Information</h4>
                
                <div className="space-y-3 text-sm">
                  <div className="flex items-start justify-between">
                    <span className="text-gray-600 flex items-center">
                      <Calendar size={14} className="mr-2" />
                      Current Build:
                    </span>
                    <span className="text-gray-800 text-right">{developmentInfo.buildDate}</span>
                  </div>
                  
                  <div className="flex items-start justify-between">
                    <span className="text-gray-600 flex items-center">
                      <Clock size={14} className="mr-2" />
                      Last Updated:
                    </span>
                    <span className="text-gray-800 text-right">{developmentInfo.lastModified}</span>
                  </div>
                </div>
                
                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded">
                  <h5 className="text-blue-800 text-xs font-medium mb-2">📅 TO FIND ORIGINAL CREATION DATE:</h5>
                  <ul className="text-xs text-blue-700 space-y-1">
                    <li>• Check domain registration: WHOIS lookup for thestimson.com</li>
                    <li>• Login to your hosting provider dashboard</li>
                    <li>• Check your email for project start communications</li>
                    <li>• Look at original files on your local computer</li>
                    <li>• Check payment records for domain/hosting purchases</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Historical Tracking Enhancement */}
          <div className="mt-8 bg-gray-50 border border-gray-200 p-6">
            <h3 className="text-gray-800 text-lg font-light tracking-[2px] mb-4">DEVELOPMENT TIMELINE INVESTIGATION</h3>
            
            <div className="space-y-4">
              <div className="bg-white p-4 border border-gray-300 rounded">
                <h4 className="text-gray-700 text-sm font-medium mb-2">🔍 STEP 1: Check Domain Registration</h4>
                <p className="text-xs text-gray-600 mb-2">Domain registration date will show when the project officially started:</p>
                <div className="flex items-center space-x-2">
                  <code className="text-xs bg-gray-100 px-2 py-1 rounded">whois thestimson.com</code>
                  <span className="text-xs text-gray-500">or visit</span>
                  <a href="https://who.is/whois/thestimson.com" target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:text-blue-800">who.is/whois/thestimson.com</a>
                </div>
              </div>
              
              <div className="bg-white p-4 border border-gray-300 rounded">
                <h4 className="text-gray-700 text-sm font-medium mb-2">🔍 STEP 2: Check Hosting Provider</h4>
                <p className="text-xs text-gray-600 mb-2">Login to your Netlify dashboard to see deployment history:</p>
                <div className="flex items-center space-x-2">
                  <a href="https://app.netlify.com" target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:text-blue-800">app.netlify.com</a>
                  <span className="text-xs text-gray-500">→ Sites → thestimson.com → Deploys</span>
                </div>
              </div>
              
              <div className="bg-white p-4 border border-gray-300 rounded">
                <h4 className="text-gray-700 text-sm font-medium mb-2">🔍 STEP 3: Check Email Records</h4>
                <p className="text-xs text-gray-600">Search your email for keywords like:</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {['THE STIMSON', 'business intelligence', 'website project', 'domain purchase', 'hosting setup'].map(term => (
                    <code key={term} className="text-xs bg-gray-100 px-2 py-1 rounded">{term}</code>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;