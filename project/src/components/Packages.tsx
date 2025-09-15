import React from 'react';
import { Check, Star, Zap, Crown, Shield } from 'lucide-react';

const Packages = () => {
  const packages = [
    {
      name: 'Bronze',
      price: 'X',
      duration: '2-3 ore',
      description: 'Perfect pentru întreținerea regulată și curățenia de bază.',
      features: [
        'Spălare manuală exterior',
        'Spălătorie interior',
        'Curățare geamuri',
        'Polish faruri',
        'Curățare basic trimuri'
      ],
      popular: false,
      icon: Shield,
      gradient: 'from-amber-600 to-amber-800',
      borderColor: 'border-amber-500/30',
      hoverBorder: 'hover:border-amber-500/60'
    },
    {
      name: 'Silver',
      price: 'X',
      duration: '4-5 ore',
      description: 'Detailing complet cu servicii avansate de protecție și finisare.',
      features: [
        'Tot ce include Bronze',
        'Polish exterior',
        'Detailing interior complet',
        'Polish trimuri interioare',
        'Ceramică pe piele'
      ],
      popular: true,
      icon: Zap,
      gradient: 'from-gray-400 to-gray-600',
      borderColor: 'border-[#FFD329]',
      hoverBorder: 'hover:border-[#FFD329]'
    },
    {
      name: 'Gold',
      price: 'X',
      duration: '6-8 ore',
      description: 'Experiența premium completă cu toate serviciile și garanție extinsă.',
      features: [
        'Tot ce include Silver',
        'Ceramică pe caroserie',
        'Retapițare plafon',
        'Revopsit scaun șofer',
        'Polish faruri premium',
        'Garanție rezultat'
      ],
      popular: false,
      icon: Crown,
      gradient: 'from-yellow-400 to-yellow-600',
      borderColor: 'border-yellow-500/30',
      hoverBorder: 'hover:border-yellow-500/60'
    }
  ];

  return (
    <section id="packages" className="py-8 xs:py-10 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-br from-[#0A0A0A] via-[#1A1A1A] to-[#0F0F0F] relative overflow-hidden border-t border-[#333333]/50">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0">
        {/* Dynamic floating orbs */}
        <div className="absolute top-1/4 right-1/4 w-20 h-20 xs:w-32 xs:h-32 bg-[#FFD329]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 left-1/3 w-24 h-24 xs:w-40 xs:h-40 bg-[#C0C0C0]/8 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-16 h-16 xs:w-24 xs:h-24 bg-[#FFD329]/8 rounded-full blur-2xl animate-pulse delay-500"></div>
        <div className="absolute bottom-1/4 left-1/4 w-18 h-18 xs:w-28 xs:h-28 bg-[#C0C0C0]/6 rounded-full blur-2xl animate-pulse delay-1500"></div>
        
        {/* Premium hexagon pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='52' viewBox='0 0 60 52' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FFD329' fill-opacity='0.1'%3E%3Cpath d='M30 0l15 8.66v17.32L30 34.64 15 25.98V8.66L30 0zm0 4.33L18 10.4v13.2l12 6.93 12-6.93V10.4L30 4.33z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 52px'
          }}></div>
        </div>
      </div>
      
      <div className="container mx-auto px-3 xs:px-4 sm:px-6">
        <div className="text-center mb-8 xs:mb-12 sm:mb-16">
          <h2 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 xs:mb-4 sm:mb-6 relative z-10 px-2">
            Pachetele <span className="text-[#FFD329]">Noastre</span>
          </h2>
          <p className="text-sm xs:text-base sm:text-lg lg:text-xl text-[#C0C0C0] max-w-4xl mx-auto px-2 relative z-10 leading-relaxed">
            Fiecare pachet este conceput pentru a oferi rezultate excepționale, folosind doar produse premium și tehnici profesionale. 
            <span className="block mt-2 text-[#FFD329] font-semibold">Transformarea ta începe cu o simplă programare!</span>
          </p>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 xs:gap-6 sm:gap-8">
            {packages.map((pkg, index) => (
              <div 
                key={index}
                className={`relative group transition-all duration-500 hover:transform hover:scale-105 ${
                  pkg.popular ? 'md:col-span-2 lg:col-span-1 lg:-mt-8 lg:mb-8' : ''
                }`}
              >
                {/* Popular Badge */}
                {pkg.popular && (
                  <div className="absolute -top-3 xs:-top-4 left-1/2 transform -translate-x-1/2 z-20">
                    <div className="bg-gradient-to-r from-[#FFD329] to-[#FFA500] text-black px-4 xs:px-6 py-1.5 xs:py-2 rounded-full text-xs xs:text-sm font-bold flex items-center space-x-1 xs:space-x-2 shadow-lg">
                      <Star className="w-3 h-3 xs:w-4 xs:h-4 fill-current" />
                      <span>Cel mai popular</span>
                    </div>
                  </div>
                )}

                {/* Card */}
                <div className={`relative bg-gradient-to-br from-[#1C1C1C]/95 to-[#0F0F0F]/95 backdrop-blur-sm rounded-3xl p-4 xs:p-6 sm:p-8 border-2 transition-all duration-500 ${
                  pkg.popular 
                    ? `${pkg.borderColor} shadow-2xl shadow-[#FFD329]/20` 
                    : `${pkg.borderColor} ${pkg.hoverBorder} hover:shadow-xl hover:shadow-white/10`
                } overflow-hidden`}>
                  
                  {/* Background Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${pkg.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-500`}></div>
                  
                  {/* Content */}
                  <div className="relative z-10">
                    {/* Header */}
                    <div className="text-center mb-6 xs:mb-8">
                      <div className={`w-12 h-12 xs:w-16 xs:h-16 mx-auto mb-3 xs:mb-4 bg-gradient-to-br ${pkg.gradient} rounded-2xl flex items-center justify-center shadow-lg`}>
                        <pkg.icon className="w-6 h-6 xs:w-8 xs:h-8 text-white" />
                      </div>
                      
                      <h3 className={`text-xl xs:text-2xl sm:text-3xl font-bold mb-2 xs:mb-3 ${
                        pkg.popular ? 'text-[#FFD329]' : 'text-white'
                      } group-hover:text-[#FFD329] transition-colors duration-300`}>
                        {pkg.name}
                      </h3>
                      
                      <div className="mb-3 xs:mb-4">
                        <span className="text-3xl xs:text-4xl sm:text-5xl font-bold text-white">{pkg.price}</span>
                        <span className="text-[#C0C0C0] ml-1 xs:ml-2 text-base xs:text-lg">RON</span>
                      </div>
                      
                      <div className="inline-flex items-center bg-[#333333]/50 px-3 xs:px-4 py-1.5 xs:py-2 rounded-full mb-3 xs:mb-4">
                        <span className="text-[#FFD329] text-xs xs:text-sm font-semibold">{pkg.duration}</span>
                      </div>
                      
                      <p className="text-[#C0C0C0] group-hover:text-white text-xs xs:text-sm sm:text-base leading-relaxed transition-colors duration-300 px-2">
                        {pkg.description}
                      </p>
                    </div>

                    {/* Features */}
                    <div className="mb-6 xs:mb-8">
                      <h4 className="text-white font-semibold mb-3 xs:mb-4 text-center text-sm xs:text-base">Ce include:</h4>
                      <ul className="space-y-2 xs:space-y-3">
                        {pkg.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start group/item">
                            <div className="w-4 h-4 xs:w-5 xs:h-5 bg-[#FFD329] rounded-full flex items-center justify-center mr-2 xs:mr-3 mt-0.5 flex-shrink-0 group-hover/item:scale-110 transition-transform duration-200">
                              <Check className="w-2.5 h-2.5 xs:w-3 xs:h-3 text-black" />
                            </div>
                            <span className="text-[#C0C0C0] group-hover:text-white text-xs xs:text-sm sm:text-base transition-colors duration-300">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA Button */}
                    <button className={`w-full py-3 xs:py-4 rounded-xl font-bold text-sm xs:text-base sm:text-lg transition-all duration-300 transform hover:scale-105 ${
                      pkg.popular
                        ? 'bg-gradient-to-r from-[#FFD329] to-[#FFA500] hover:from-[#FFA500] hover:to-[#FFD329] text-black shadow-lg hover:shadow-[#FFD329]/25'
                        : 'border-2 border-[#FFD329] text-[#FFD329] hover:bg-[#FFD329] hover:text-black hover:shadow-lg hover:shadow-[#FFD329]/25'
                    }`}>
                      <span className="flex items-center justify-center space-x-2">
                        <span>Alege {pkg.name}</span>
                        {pkg.popular && <Star className="w-4 h-4 xs:w-5 xs:h-5 fill-current" />}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center mt-8 xs:mt-10 sm:mt-12 md:mt-16 relative z-10">
          <div className="bg-gradient-to-r from-[#1C1C1C]/80 to-[#333333]/80 backdrop-blur-sm rounded-3xl p-4 xs:p-6 sm:p-8 border border-[#333333] max-w-2xl mx-auto">
            <h3 className="text-lg xs:text-xl sm:text-2xl font-bold text-white mb-3 xs:mb-4 px-2">
              Ai nevoie de ceva personalizat?
            </h3>
            <p className="text-[#C0C0C0] mb-4 xs:mb-6 text-xs xs:text-sm sm:text-base px-2 leading-relaxed">
              Contactează-ne pentru o ofertă personalizată adaptată nevoilor tale specifice.
            </p>
            <div className="flex flex-col xs:flex-row gap-3 xs:gap-4 justify-center">
              <button className="bg-[#FFD329] hover:bg-[#FFD329]/90 text-black px-6 xs:px-8 py-2.5 xs:py-3 rounded-lg font-bold text-sm xs:text-base transition-all duration-300 hover:shadow-lg hover:shadow-[#FFD329]/25 hover:scale-105">
                Contactează-ne
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom border separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFD329]/30 to-transparent"></div>
    </section>
  );
};

export default Packages;