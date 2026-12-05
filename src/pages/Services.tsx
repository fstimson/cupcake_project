import React from 'react';
import { Link } from 'react-router-dom';
import { Database, BarChart3, Cog, Users } from 'lucide-react';
import VisitorInfoWrapper from '../components/VisitorInfoWrapper';

const Services: React.FC = () => {
  const services = [
    {
      icon: Database,
      title: 'Data Integration',
      description: 'Seamlessly connect and consolidate data from multiple sources including databases, APIs, cloud services, and legacy systems.',
      features: [
        'Multi-source data connectivity',
        'Real-time synchronization',
        'Data quality validation',
        'Automated ETL processes'
      ]
    },
    {
      icon: BarChart3,
      title: 'Analytics & Visualization',
      description: 'Transform raw data into compelling visual stories with interactive dashboards and advanced analytics capabilities.',
      features: [
        'Interactive dashboards',
        'Custom visualizations',
        'Predictive analytics',
        'Mobile-responsive design'
      ]
    },
    {
      icon: Cog,
      title: 'Custom Development',
      description: 'Tailor-made solutions designed specifically for your unique business requirements and existing infrastructure.',
      features: [
        'Bespoke development',
        'API integrations',
        'White-label solutions',
        'Legacy system modernization'
      ]
    },
    {
      icon: Users,
      title: 'Consulting & Training',
      description: 'Expert guidance and comprehensive training to maximize the value of your business intelligence investment.',
      features: [
        'Strategic consulting',
        'Team training programs',
        'Best practices guidance',
        'Ongoing support'
      ]
    }
  ];

  return (
    <VisitorInfoWrapper>
      <div className="bg-white">
        {/* Content starts immediately after header */}
        <div className="pt-8">
          {/* Services Grid */}
          <div className="py-20 px-8 lg:px-20">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {services.map((service, index) => (
                  <div key={index} className="group">
                    <div className="p-8 border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center mb-6">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mr-4 group-hover:bg-gray-200 transition-colors duration-300">
                          <service.icon size={28} className="text-gray-600" />
                        </div>
                        <h3 className="text-gray-800 text-xl font-light tracking-[2px]">{service.title}</h3>
                      </div>
                      
                      <p className="text-gray-500 text-sm font-light leading-relaxed mb-6">
                        {service.description}
                      </p>
                      
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="text-sm font-light text-gray-600">
                            • {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="py-20 px-8 lg:px-20 bg-gray-50">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-gray-800 text-2xl font-light tracking-[4px] mb-4">READY TO GET STARTED?</h2>
              <p className="text-gray-500 text-sm font-light mb-8 leading-relaxed">
                Let's discuss how our services can transform your business intelligence capabilities
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="inline-block px-8 py-4 bg-gray-600 text-white text-sm font-light tracking-[2px] uppercase hover:bg-gray-700 transition-colors duration-300"
                >
                  Contact Us
                </Link>
                <Link
                  to="/plans"
                  className="inline-block px-8 py-4 border border-gray-300 text-gray-800 text-sm font-light tracking-[2px] uppercase hover:bg-gray-50 transition-colors duration-300"
                >
                  View Plans
                </Link>
              </div>
            </div>
          </div>
        </div>

      </div>
    </VisitorInfoWrapper>
  );
};

export default Services;