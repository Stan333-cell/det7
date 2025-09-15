import React, { useState, useEffect, useRef } from 'react';
import { Shield, Leaf, Award, Users } from 'lucide-react';

const AnimatedCounter = ({ end, duration = 2000, suffix = '' }: { end: number; duration?: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
          
          const startTime = Date.now();
          const startCount = 0;
          
          const updateCount = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentCount = Math.floor(startCount + (end - startCount) * easeOutQuart);
            
            setCount(currentCount);
            
            if (progress < 1) {
              requestAnimationFrame(updateCount);
            } else {
              setCount(end);
            }
          };
          
          requestAnimationFrame(updateCount);
        }
      },
      { threshold: 0.3 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, [end, duration, hasStarted]);

  return (
    <div ref={counterRef} className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FFD329]">
      {count}{suffix}
    </div>
  );
};

const WhyZett = () => {
  const features = [
    {
      icon: Shield,
      title: 'Rezultat garantat',
      description: 'Luciu impecabil și atenție la detalii în fiecare proiect. Transformăm imperfecțiunile în perfecțiune.',
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: Leaf,
      title: 'Ceramică avansată',
      description: 'Aplicăm ceramică pe piele și caroserie pentru protecție de lungă durată și aspect impecabil.',
      color: 'from-green-400 to-green-600'
    },
    {
      icon: Users,
      title: 'Servicii complete',
      description: 'De la detailing interior/exterior la retapițare plafon și revopsit scaun șofer - totul într-un singur loc.',
      color: 'from-purple-400 to-purple-600'
    },
    {
      icon: Award,
      title: 'Locație centrală în București',
      description: 'Str. Someș Nr. 2C, București - ușor accesibil pentru toți clienții din capitală.',
      color: 'from-orange-400 to-orange-600'
    }
  ];

  const stats = [
    {
      number: 500,
      suffix: '+',
      label: 'Clienți Mulțumiți',
      description: 'Au ales serviciile noastre premium'
    },
    {
      number: 1200,
      suffix: '+',
      label: 'Proiecte Finalizate',
      description: 'Transformări de la zgârieturi la WOW'
    },
    {
      number: 5,
      suffix: '',
      label: 'Ani Experiență',
      description: 'În detailing auto profesional'
    },
    {
      number: 100,
      suffix: '%',
      label: 'Satisfacție Clienți',
      description: 'Rating mediu pe Google Reviews'
    }
  ];

  return (
    <section id="about" className="py-8 xs:py-10 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-br from-[#0F0F0F] via-[#1A1A1A] to-[#0A0A0A] relative overflow-hidden border-t border-[#333333]/50">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Car detailing themed floating elements */}
        <div className="absolute top-10 left-10 xs:top-20 xs:left-20 w-12 h-12 xs:w-20 xs:h-20 bg-[#FFD329]/8 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-16 right-16 xs:bottom-32 xs:right-32 w-20 h-20 xs:w-32 xs:h-32 bg-[#C0C0C0]/6 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-10 h-10 xs:w-16 xs:h-16 bg-[#FFD329]/6 rounded-full blur-xl animate-pulse delay-700"></div>
        
        {/* Subtle tire track pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="w-full h-full" style={{
            backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(255, 211, 41, 0.1) 20px, rgba(255, 211, 41, 0.1) 22px, transparent 22px, transparent 40px)`,
          }}></div>
        </div>
      </div>
      
      <div className="container mx-auto px-3 xs:px-4 sm:px-6">
        <div className="text-center mb-8 xs:mb-12 sm:mb-16">
          <h2 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 xs:mb-4 sm:mb-6 relative z-10 px-2">
            De ce <span className="text-[#FFD329]">4DETAILING?</span>
          </h2>
          <p className="text-sm xs:text-base sm:text-lg lg:text-xl text-[#C0C0C0] max-w-3xl mx-auto px-2 relative z-10 leading-relaxed">
            Transformăm fiecare vehicul cu pasiune și profesionalism. Folosim tehnici avansate și produse premium pentru rezultate care depășesc așteptările.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 xs:gap-8 lg:gap-12 items-center max-w-7xl mx-auto relative z-10">
          {/* Video Section - Left Side */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#333333]/50">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-[250px] xs:h-[300px] sm:h-[350px] md:h-[450px] lg:h-[500px] xl:h-[600px] object-cover pointer-events-none"
                style={{ pointerEvents: 'none' }}
              >
                <source src="videos/why.mp4" type="video/mp4" />
                {/* Fallback image if video doesn't load */}
                <div className="w-full h-[250px] xs:h-[300px] sm:h-[350px] md:h-[450px] lg:h-[500px] xl:h-[600px] bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 xs:w-16 xs:h-16 sm:w-20 sm:h-20 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-3 xs:mb-4">
                      <Award className="w-6 h-6 xs:w-8 xs:h-8 sm:w-10 sm:h-10 text-black" />
                    </div>
                    <p className="text-white text-sm xs:text-base sm:text-lg px-2">Detailing Auto Profesional</p>
                  </div>
                </div>
              </video>
              
              {/* Overlay gradient for better text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
              
              {/* Decorative elements */}
              <div className="absolute -top-1 -left-1 xs:-top-2 xs:-left-2 sm:-top-4 sm:-left-4 w-4 h-4 xs:w-6 xs:h-6 sm:w-8 sm:h-8 bg-[#FFD329] rounded-full opacity-80"></div>
              <div className="absolute -bottom-1 -right-1 xs:-bottom-2 xs:-right-2 sm:-bottom-4 sm:-right-4 w-6 h-6 xs:w-8 xs:h-8 sm:w-12 sm:h-12 bg-[#FFD329]/60 rounded-full opacity-60"></div>
            </div>
          </div>

          {/* Features Section - Right Side */}
          <div className="space-y-3 xs:space-y-4 sm:space-y-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group bg-[#333333]/80 backdrop-blur-sm p-3 xs:p-4 sm:p-6 rounded-2xl border border-[#333333] hover:border-[#FFD329]/50 hover:shadow-lg hover:shadow-[#FFD329]/10 transition-all duration-300 hover:transform hover:scale-[1.02]"
              >
                <div className="flex items-start space-x-2 xs:space-x-3 sm:space-x-4">
                  <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 bg-[#FFD329] hover:bg-[#FFD329]/90 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:shadow-lg group-hover:shadow-[#FFD329]/25 transition-all duration-300">
                    <feature.icon className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-black" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm xs:text-base sm:text-lg font-bold text-white mb-1 xs:mb-2 group-hover:text-[#FFD329] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-[#C0C0C0] group-hover:text-white leading-relaxed text-xs xs:text-sm sm:text-base transition-colors">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics Section */}
        <div className="mt-10 xs:mt-12 sm:mt-16 lg:mt-20 xl:mt-24 relative z-10">
          <div className="text-center mb-8 xs:mb-10 sm:mb-12 md:mb-16">
            <h3 className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2 xs:mb-3 sm:mb-4 px-2">
              Rezultatele vorbesc de la sine
            </h3>
            <p className="text-[#C0C0C0] text-xs xs:text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-2 leading-relaxed">
              Cifrele care demonstrează calitatea și profesionalismul serviciilor noastre
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 xs:gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="group bg-gradient-to-br from-[#1C1C1C]/95 to-[#0F0F0F]/95 backdrop-blur-sm p-3 xs:p-4 sm:p-6 lg:p-8 rounded-2xl border border-[#333333] hover:border-[#FFD329]/50 hover:shadow-xl hover:shadow-[#FFD329]/15 transition-all duration-300 text-center relative overflow-hidden"
              >
                {/* Background decorative element */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FFD329]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10">
                  {/* Animated Number */}
                  <div className="text-lg xs:text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-[#FFD329]">
                    <AnimatedCounter 
                      end={stat.number} 
                      suffix={stat.suffix}
                      duration={2000 + index * 200} 
                    />
                  </div>
                  
                  {/* Label */}
                  <h4 className="text-white group-hover:text-[#FFD329] font-bold text-xs xs:text-sm sm:text-base lg:text-lg mt-1 xs:mt-2 mb-1 transition-colors duration-300">
                    {stat.label}
                  </h4>
                  
                  {/* Description */}
                  <p className="text-[#C0C0C0] group-hover:text-white text-xs leading-relaxed transition-colors duration-300">
                    {stat.description}
                  </p>
                </div>

                {/* Decorative corner elements */}
                <div className="absolute top-1 right-1 xs:top-2 xs:right-2 w-1.5 h-1.5 xs:w-2 xs:h-2 bg-[#FFD329]/20 rounded-full group-hover:bg-[#FFD329]/40 transition-colors duration-300"></div>
                <div className="absolute bottom-1 left-1 xs:bottom-2 xs:left-2 w-1 h-1 bg-[#FFD329]/30 rounded-full group-hover:bg-[#FFD329]/60 transition-colors duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom border separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFD329]/30 to-transparent"></div>
    </section>
  );
};

export default WhyZett;