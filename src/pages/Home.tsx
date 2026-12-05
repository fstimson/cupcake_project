import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BarChart3, TrendingUp } from 'lucide-react';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white">
      {/* Main Hero Section - Clean Layout with Background Art */}
      <div className="px-20 lg:px-20">
        <div
          className="min-h-[80vh] border-l border-r border-gray-200 relative overflow-hidden bg-white -mt-16"
          style={{
            backgroundImage: 'url(/image copy copy.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          <div className="absolute inset-0 bg-white/60"></div>

          <div className="flex items-center justify-center min-h-[80vh] px-8 lg:px-16 relative z-10">
            <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

              <div className="space-y-6 lg:pl-8 relative">
                <div className="flex items-center gap-4 mb-4 group hover:translate-x-2 transition-transform duration-300">
                  <div className="w-9 h-9 bg-gray-800 flex items-center justify-center">
                    <BarChart3 size={20} className="text-white" />
                  </div>
                  <span className="text-gray-700 text-3xl tracking-[1.8px] font-light">
                    <span className="font-bold">trade</span>
                    <span className="font-normal">block</span>
                  </span>
                </div>

                <p className="text-gray-500 text-xs font-light tracking-[2.7px] mb-6 leading-relaxed">
                  Advanced analytics and business intelligence solutions crafted with precision
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/about"
                    className="inline-block px-5 py-2 border border-gray-300 bg-transparent text-gray-700 text-xs font-light tracking-[2.7px] uppercase transition-all duration-300 hover:bg-gray-100 hover:border-gray-600 hover:text-gray-900"
                  >
                    Learn More
                  </Link>

                  <Link
                    to="/services"
                    className="inline-flex items-center px-5 py-2 border border-gray-300 bg-transparent text-gray-700 text-xs font-light tracking-[2.7px] uppercase transition-all duration-300 hover:bg-gray-100 hover:border-gray-600 hover:text-gray-900"
                  >
                    <TrendingUp size={14} className="mr-2" />
                    View Services
                  </Link>
                </div>

                <div className="absolute left-0 right-0 h-px bg-gray-300 mt-6" style={{ width: '100vw', marginLeft: 'calc(-50vw + 50%)' }}></div>

                <div className="w-4 h-4 bg-gray-200 opacity-60 mt-12"></div>
              </div>

              <div className="relative h-96 flex items-center justify-center">
                <img
                  src="https://i.ibb.co/YBBkymZM/rocks.png"
                  alt="Rocks"
                  className="w-full h-auto object-contain"
                  style={{
                    mixBlendMode: 'darken',
                    filter: 'contrast(1.3) brightness(0.8)'
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Blue Nile Section */}
      <div className="px-20 lg:px-20">
        <div className="border-l border-r border-gray-200 bg-white py-8 -mt-32">
          <div className="px-8 lg:px-16">
            <div className="max-w-6xl mx-auto">
              <div className="text-left ml-8 pl-16">
                <div
                  onClick={() => navigate('/blue-nile')}
                  className="group transition-all duration-300 hover:scale-105 inline-block relative z-10 cursor-pointer"
                >
                  <div className="h-16 w-48 flex items-center">
                    <img
                      src="https://i.ibb.co/fzDjxN0g/Blue-Nile-Side-Rail.jpg"
                      alt="Blue Nile"
                      className="w-48 h-auto opacity-90 hover:opacity-100 transition-opacity duration-300"
                    />
                  </div>
                  <p className="text-gray-500 text-xs font-light tracking-[2px] mt-1 text-center relative z-20">
                    Click logo to open
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Data Section */}
      <section className="px-20 lg:px-20">
        <div className="border-l border-r border-gray-200 bg-white py-14 text-center">
          <div className="px-8 lg:px-16">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-4xl font-bold tracking-[2px] text-gray-900 sm:text-5xl">Data</h2>
              <p className="mt-4 text-sm font-light tracking-[2.5px] text-gray-500">Retail and payroll databases</p>
              <Link
                to="/data"
                className="mt-5 inline-block text-xs font-light uppercase tracking-[2.5px] text-gray-500 underline decoration-gray-300 underline-offset-8 transition-colors duration-300 hover:text-gray-900"
              >
                Click to view the data page
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Updates Section */}
      <div className="px-20 lg:px-20">
        <div className="border-l border-r border-gray-200 bg-gray-50 py-12">
          <div className="px-8 lg:px-16">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-8 h-8 bg-gray-600 flex items-center justify-center">
                  <TrendingUp size={16} className="text-white" />
                </div>
                <h2 className="text-gray-800 text-xl font-light tracking-[3px] uppercase">Updates</h2>
              </div>

              <div className="space-y-6">
                <div className="border-l-2 border-gray-600 pl-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-gray-800 text-lg font-light tracking-[2px]">WELCOME BLUE NILE</h3>
                    <span className="text-gray-500 text-xs font-light tracking-[2px] uppercase">This Week</span>
                  </div>
                  <p className="text-gray-600 text-sm font-light leading-relaxed">
                    Blue Nile has been added as a featured planning and analytics case study. Their dedicated portal highlights strategic insights, operational improvements, and planning transformations designed for their business.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
