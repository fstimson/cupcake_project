import React, { useState } from 'react';
import { X, User, Mail, Building, Phone, CheckCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface VisitorInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const VisitorInfoModal: React.FC<VisitorInfoModalProps> = ({ isOpen, onClose }) => {
  const { setVisitorInfo } = useAppContext();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.name.trim() || !formData.email.trim()) {
      alert('Please fill in your name and email address.');
      return;
    }

    setIsSubmitting(true);

    // Simulate submission delay
    setTimeout(() => {
      const visitorData = {
        ...formData,
        timestamp: new Date().toISOString(),
        sessionId: Math.random().toString(36).substr(2, 9)
      };

      // Save to localStorage
      localStorage.setItem('stimson_visitor', JSON.stringify(visitorData));
      
      // Update context
      setVisitorInfo(visitorData);

      // Log visitor info (in real app, this would go to your database)
      console.log('Visitor registered:', visitorData);
      
      // Also add to visitor logs for admin dashboard
      const existingLogs = localStorage.getItem('stimson_visitor_logs');
      let logs = [];
      if (existingLogs) {
        try {
          logs = JSON.parse(existingLogs);
        } catch (error) {
          console.error('Error parsing existing logs:', error);
        }
      }
      logs.push(visitorData);
      localStorage.setItem('stimson_visitor_logs', JSON.stringify(logs));
      
      // In a real application, you would send this to your server/database
      // and potentially send email notifications

      setSubmitted(true);
      setIsSubmitting(false);

      // Close modal after success message
      setTimeout(() => {
        onClose();
        setSubmitted(false);
        setFormData({ name: '', email: '', company: '', phone: '' });
      }, 2000);
    }, 1500);
  };

  const handleClose = () => {
    onClose();
    setFormData({ name: '', email: '', company: '', phone: '' });
    setSubmitted(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={handleClose} />
      
      {/* Modal */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative bg-white w-full max-w-md rounded-lg shadow-xl">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-gray-800 text-lg font-light tracking-[2px]">VISITOR INFORMATION</h2>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {submitted ? (
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-green-600" />
                </div>
                <h3 className="text-gray-800 text-xl font-light tracking-[2px] mb-2">WELCOME!</h3>
                <p className="text-gray-500 text-sm font-light">
                  Thank you for your information. You now have access to all content and features.
                </p>
              </div>
            ) : (
              <>
                <div className="text-center mb-6">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <User size={24} className="text-gray-600" />
                  </div>
                  <p className="text-gray-500 text-sm font-light leading-relaxed">
                    Please provide your information to access our business intelligence platform
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="visitor-name" className="block text-sm font-light text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        id="visitor-name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 focus:border-gray-600 focus:outline-none transition-colors duration-300 text-sm"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="visitor-email" className="block text-sm font-light text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="email"
                        id="visitor-email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 focus:border-gray-600 focus:outline-none transition-colors duration-300 text-sm"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="visitor-company" className="block text-sm font-light text-gray-700 mb-2">
                      Company Name <span className="text-gray-400">(Optional)</span>
                    </label>
                    <div className="relative">
                      <Building size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        id="visitor-company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 focus:border-gray-600 focus:outline-none transition-colors duration-300 text-sm"
                        placeholder="Your Company"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="visitor-phone" className="block text-sm font-light text-gray-700 mb-2">
                      Phone Number <span className="text-gray-400">(Optional)</span>
                    </label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="tel"
                        id="visitor-phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 focus:border-gray-600 focus:outline-none transition-colors duration-300 text-sm"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full flex items-center justify-center py-3 text-sm font-light tracking-[2px] uppercase transition-colors duration-300 ${
                      isSubmitting
                        ? 'bg-gray-400 text-white cursor-not-allowed'
                        : 'bg-gray-600 text-white hover:bg-gray-700'
                    }`}
                  >
                    {isSubmitting ? 'Submitting...' : 'Access Platform'}
                  </button>
                </form>

                <div className="mt-4 text-center">
                  <p className="text-xs text-gray-500">
                    Your information will be saved for future visits
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisitorInfoModal;