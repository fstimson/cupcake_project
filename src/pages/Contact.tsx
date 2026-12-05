import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import VisitorInfoWrapper from '../components/VisitorInfoWrapper';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Thank you for your message. We will get back to you soon!');
      setFormData({
        name: '',
        email: '',
        company: '',
        subject: '',
        message: ''
      });
    }, 2000);
  };

  return (
    <VisitorInfoWrapper>
      <div className="bg-white">
        {/* Content starts immediately after header */}
        <div className="pt-8">
          {/* Contact Form & Info */}
          <div className="py-20 px-8 lg:px-20">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                {/* Contact Information */}
                <div className="space-y-8">
                  <div>
                    <h2 className="text-gray-800 text-xl font-light tracking-[4px] mb-8">GET IN TOUCH</h2>
                    <p className="text-gray-500 text-sm font-light leading-relaxed mb-8">
                      Have a question about the retail or payroll datasets? Use the form to tell us what information you need.
                    </p>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Mail size={20} className="text-gray-600" />
                      </div>
                      <div>
                        <h3 className="text-gray-800 text-sm font-light tracking-[2px] mb-1">EMAIL</h3>
                        <p className="text-gray-500 text-sm font-light">fstimson@thestimson.com</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Phone size={20} className="text-gray-600" />
                      </div>
                      <div>
                        <h3 className="text-gray-800 text-sm font-light tracking-[2px] mb-1">PHONE</h3>
                        <p className="text-gray-500 text-sm font-light">917-301-9502</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin size={20} className="text-gray-600" />
                      </div>
                      <div>
                        <h3 className="text-gray-800 text-sm font-light tracking-[2px] mb-1">ADDRESS</h3>
                        <p className="text-gray-500 text-sm font-light">
                          2205 3rd Avenue #4B<br />
                          New York, NY 10035
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-8">
                    <h3 className="text-gray-800 text-sm font-light tracking-[2px] mb-4">BUSINESS HOURS</h3>
                    <div className="space-y-2 text-sm font-light text-gray-500">
                      <div className="flex justify-between">
                        <span>Monday - Friday</span>
                        <span>9:00 AM - 6:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Saturday</span>
                        <span>10:00 AM - 4:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Sunday</span>
                        <span>Closed</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Form */}
                <div className="lg:col-span-2">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-light text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full p-4 border border-gray-300 focus:border-gray-600 focus:outline-none transition-colors duration-300"
                          placeholder="John Doe"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-light text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full p-4 border border-gray-300 focus:border-gray-600 focus:outline-none transition-colors duration-300"
                          placeholder="john@company.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="company" className="block text-sm font-light text-gray-700 mb-2">
                          Company Name
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          className="w-full p-4 border border-gray-300 focus:border-gray-600 focus:outline-none transition-colors duration-300"
                          placeholder="Your Company"
                        />
                      </div>

                      <div>
                        <label htmlFor="subject" className="block text-sm font-light text-gray-700 mb-2">
                          Subject *
                        </label>
                        <input
                          type="text"
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          required
                          className="w-full p-4 border border-gray-300 focus:border-gray-600 focus:outline-none transition-colors duration-300"
                          placeholder="Retail or payroll dataset"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-light text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={6}
                        className="w-full p-4 border border-gray-300 focus:border-gray-600 focus:outline-none transition-colors duration-300 resize-vertical"
                        placeholder="Tell us which dataset you are interested in and what you would like to know..."
                      />
                    </div>

                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`inline-flex items-center px-8 py-4 text-sm font-light tracking-[2px] uppercase transition-all duration-300 ${
                          isSubmitting
                            ? 'bg-gray-400 text-white cursor-not-allowed'
                            : 'bg-gray-600 text-white hover:bg-gray-700'
                        }`}
                      >
                        <Send size={16} className="mr-2" />
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </VisitorInfoWrapper>
  );
};

export default Contact;