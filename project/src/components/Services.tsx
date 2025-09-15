import React from 'react';
import { Car, Sparkles, Shield, Wrench, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Car,
      title: 'Detailing Exterior',
      description: 'Polish exterior în 2 pași pentru un luciu impecabil. Spălătorie exterior completă cu atenție la fiecare detaliu.',
      features: ['Spălătorie exterior', 'Polish în 2 pași', 'Ceramică pe caroserie', 'Polish faruri'],
      image: 'images/exterior.jpg'
    },
    {
      icon: Sparkles,
      title: 'Detailing Interior',
      description: 'Detailing interior complet cu ceramică pe piele și polish trimuri interioare pentru un aspect premium.',
      features: ['Spălătorie interior', 'Ceramică pe piele', 'Polish trimuri interioare', 'Retapițare plafon'],
      image: 'images/interior.jpg'
    },
    {
      icon: Shield,
      title: 'Ceramică Avansată',
      description: 'Aplicăm ceramică pe caroserie și piele pentru protecție superioară și aspect de lungă durată.',
      features: ['Ceramică pe caroserie', 'Ceramică pe piele', 'Protecție UV', 'Rezistență la zgârieturi'],
      image: 'images/ceramic.jpg'
    },
    {
      icon: Wrench,
      title: 'Servicii Speciale',
      description: 'Revopsit scaun șofer și alte servicii specializate pentru restaurarea completă a interiorului.',
      features: ['Revopsit scaun șofer', 'Retapițare plafon', 'Polish faruri', 'Restaurare interior'],
      image: 'images/paint.jpg'
    }
  ];

  return (
    <section id="services" className="py-8 xs:py-10 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-br from-[#0A0A0A] via-[#1A1A1A] to-[#0F0F0F] relative overflow-hidden border-t border-[#333333]/50">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Subtle car-themed patterns */}
        <div className="absolute top-5 left-5 xs:top-10 xs:left-10 w-20 h-20 xs:w-32 xs:h-32 bg-[#FFD329]/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 xs:bottom-20 xs:right-20 w-32 h-32 xs:w-48 xs:h-48 bg-[#C0C0C0]/3 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 xs:w-24 xs:h-24 bg-[#FFD329]/3 rounded-full blur-2xl animate-pulse delay-500"></div>
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="w-full h-full" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 211, 41, 0.3) 1px, transparent 0)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
      </div>
      
      <div className="container mx-auto px-3 xs:px-4 sm:px-6">
        <div className="text-center mb-8 xs:mb-12 sm:mb-16">
          <h2 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 xs:mb-4 sm:mb-6 relative z-10 px-2">
            Serviciile <span className="text-[#FFD329]">Noastre</span>
          </h2>
          <p className="text-sm xs:text-base sm:text-lg lg:text-xl text-[#C0C0C0] max-w-3xl mx-auto px-2 relative z-10 leading-relaxed">
            De la întreținerea de bază până la transformări complete, oferim servicii profesionale de detailing adaptate nevoilor fiecărui vehicul.
          </p>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 xs:gap-4 sm:gap-6 max-w-7xl mx-auto relative z-10">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-[#1C1C1C]/90 backdrop-blur-sm rounded-2xl overflow-hidden border border-[#333333] hover:border-[#FFD329]/50 hover:shadow-xl hover:shadow-[#FFD329]/20 transition-all duration-300 hover:transform hover:scale-105"
            >
              {/* Image Section */}
              <div className="relative h-32 xs:h-36 sm:h-40 md:h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              
              {/* Content Section */}
              <div className="p-3 xs:p-4 sm:p-6">
                {/* Icon */}
                <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 bg-[#FFD329] rounded-xl flex items-center justify-center mb-2 xs:mb-3 sm:mb-4">
                  <service.icon className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-black" />
                </div>

                {/* Title */}
                <h3 className="text-sm xs:text-base sm:text-lg md:text-xl font-bold text-white mb-1 xs:mb-2 sm:mb-3 group-hover:text-[#FFD329] transition-colors">
                  {service.title}
                </h3>
                
                {/* Description */}
                <p className="text-[#C0C0C0] group-hover:text-white text-xs xs:text-sm leading-relaxed mb-3 xs:mb-4 sm:mb-6 transition-colors">
                  {service.description}
                </p>
                
                {/* Read More Button */}
                <button className="group/btn bg-[#FFD329] hover:bg-[#FFD329]/90 text-black px-3 xs:px-4 sm:px-6 py-1.5 xs:py-2 sm:py-3 rounded-lg font-semibold text-xs transition-all duration-300 hover:shadow-lg flex items-center space-x-1 xs:space-x-2 w-full justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0">
                  <span>Afla mai multe</span>
                  <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Services Button */}
        <div className="text-center mt-8 xs:mt-10 sm:mt-12 md:mt-16 relative z-10">
          <button className="group bg-gradient-to-r from-[#FFD329] to-[#FFA500] hover:from-[#FFA500] hover:to-[#FFD329] text-black px-6 xs:px-8 sm:px-12 py-3 xs:py-4 sm:py-5 rounded-2xl font-bold text-sm xs:text-base sm:text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-[#FFD329]/25 hover:scale-105 flex items-center space-x-2 xs:space-x-3 mx-auto">
            <span>Vezi Toate Serviciile</span>
            <ArrowRight className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Bottom border separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFD329]/30 to-transparent"></div>
    </section>
  );
};

export default Services;