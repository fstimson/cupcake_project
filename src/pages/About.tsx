import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Clock, CheckCircle, Users, Database, BarChart3, Cog } from 'lucide-react';

const About: React.FC = () => {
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

  const approach = [
    {
      icon: Target,
      title: 'DISCOVERY & ANALYSIS',
      description: 'We begin by thoroughly understanding your business objectives, current data infrastructure, and specific requirements to design the optimal solution.'
    },
    {
      icon: CheckCircle,
      title: 'CUSTOM DEVELOPMENT',
      description: 'Every solution is tailored to your unique needs, ensuring seamless integration with existing systems and workflows.'
    },
    {
      icon: Users,
      title: 'TRAINING & SUPPORT',
      description: 'Comprehensive training ensures your team can maximize the value of your new business intelligence capabilities.'
    },
    {
      icon: Clock,
      title: 'CONTINUOUS OPTIMIZATION',
      description: 'Ongoing support and optimization ensure your solution evolves with your business needs and continues to deliver value.'
    }
  ];

  return (
    <div className="bg-white">
      <div className="pt-8">
        {/* Mission Statement */}
        <div className="py-20 px-8 lg:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-gray-800 text-2xl font-light tracking-[4px] mb-6">OUR MISSION</h2>
            <p className="text-gray-500 text-lg font-light leading-relaxed mb-6">
              To democratize business intelligence by making advanced analytics accessible, intuitive, and actionable for organizations of all sizes.
            </p>
            <p className="text-gray-500 text-sm font-light leading-relaxed">
              Founded with a vision to bridge the gap between complex data and meaningful insights, The Stimson specializes in creating tailored business intelligence solutions that drive real business value. We believe that every organization deserves access to the insights hidden within their data, regardless of their size or technical expertise.
            </p>
          </div>
        </div>

        {/* Combined Approach/Services Section */}
        <div className="py-20 px-8 lg:px-20 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-gray-800 text-2xl font-light tracking-[4px] mb-4">OUR APPROACH/SERVICES</h2>
              <p className="text-gray-500 text-sm font-light max-w-2xl mx-auto leading-relaxed">
                A proven methodology that ensures successful delivery and maximum value for your investment
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
              {services.map((service, index) => (
                <div key={index} className="group">
                  <div className="p-8 border border-gray-200 bg-white hover:border-gray-300 hover:shadow-lg transition-all duration-300">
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

            {/* Approach Steps */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {approach.map((step, index) => (
                <div key={index} className="border-l-2 border-gray-600 pl-6">
                  <div className="flex items-center mb-2">
                    <step.icon size={20} className="text-gray-600 mr-3" />
                    <h3 className="text-gray-800 text-lg font-light tracking-[2px]">{step.title}</h3>
                  </div>
                  <p className="text-gray-500 text-sm font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
