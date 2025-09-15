import React from 'react';
import { ArrowRight, Phone, Calendar } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-8 xs:py-10 sm:py-12 md:py-16 lg:py-20 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Large visible side orb */}
        <div className="absolute top-1/2 -translate-y-1/2 -right-8 xs:-right-16 sm:-right-32 w-24 h-24 xs:w-40 xs:h-40 sm:w-80 sm:h-80 bg-gradient-to-l from-yellow-400/15 via-yellow-500/8 to-transparent rounded-full blur-2xl animate-pulse"></div>
        
        {/* Large animated orbs */}
        <div className="absolute top-3 left-3 xs:top-5 xs:left-5 sm:top-10 sm:left-10 w-10 h-10 xs:w-16 xs:h-16 sm:w-32 sm:h-32 bg-yellow-400/10 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute top-1/4 right-5 xs:right-10 sm:right-20 w-16 h-16 xs:w-24 xs:h-24 sm:w-48 sm:h-48 bg-yellow-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-5 left-1/4 xs:bottom-10 sm:bottom-20 w-20 h-20 xs:w-32 xs:h-32 sm:w-64 sm:h-64 bg-yellow-400/8 rounded-full blur-3xl animate-pulse delay-500"></div>
        <div className="absolute bottom-3 right-3 xs:bottom-5 xs:right-5 sm:bottom-10 sm:right-10 w-12 h-12 xs:w-20 xs:h-20 sm:w-40 sm:h-40 bg-yellow-300/6 rounded-full blur-2xl animate-pulse delay-700"></div>
        
        {/* Medium orbs */}
        <div className="absolute top-1/3 left-1/2 w-8 h-8 xs:w-12 xs:h-12 sm:w-24 sm:h-24 bg-gray-400/5 rounded-full blur-xl animate-pulse delay-300"></div>
        <div className="absolute bottom-1/3 right-1/3 w-10 h-10 xs:w-14 xs:h-14 sm:w-28 sm:h-28 bg-yellow-400/7 rounded-full blur-xl animate-pulse delay-1200"></div>
        <div className="absolute top-2/3 left-1/3 w-6 h-6 xs:w-10 xs:h-10 sm:w-20 sm:h-20 bg-gray-300/4 rounded-full blur-lg animate-pulse delay-800"></div>
        
        {/* Small floating orbs */}
        <div className="hidden xs:block absolute top-8 right-1/4 xs:top-16 w-2 h-2 xs:w-3 xs:h-3 bg-yellow-400/40 rounded-full animate-pulse delay-200"></div>
        <div className="hidden xs:block absolute top-1/2 left-8 xs:left-16 w-1.5 h-1.5 xs:w-2 xs:h-2 bg-yellow-300/50 rounded-full animate-pulse delay-600"></div>
        <div className="hidden xs:block absolute bottom-1/4 left-1/2 w-3 h-3 xs:w-4 xs:h-4 bg-yellow-500/30 rounded-full animate-pulse delay-900"></div>
        <div className="hidden xs:block absolute bottom-8 right-8 xs:bottom-16 xs:right-16 w-1.5 h-1.5 xs:w-2 xs:h-2 bg-gray-400/40 rounded-full animate-pulse delay-400"></div>
        <div className="hidden xs:block absolute top-1/3 right-1/2 w-2 h-2 xs:w-3 xs:h-3 bg-yellow-400/35 rounded-full animate-pulse delay-1100"></div>
        
        {/* Tiny scattered dots */}
        <div className="hidden sm:block absolute top-12 left-1/3 xs:top-24 w-1 h-1 bg-yellow-400/60 rounded-full animate-pulse delay-100"></div>
        <div className="hidden sm:block absolute top-3/4 right-1/4 w-1 h-1 bg-gray-300/50 rounded-full animate-pulse delay-1300"></div>
        <div className="hidden sm:block absolute bottom-16 left-2/3 xs:bottom-32 w-1 h-1 bg-yellow-300/70 rounded-full animate-pulse delay-500"></div>
        <div className="hidden sm:block absolute top-20 right-1/3 xs:top-40 w-1 h-1 bg-yellow-500/50 rounded-full animate-pulse delay-800"></div>
      </div>

      <div className="container mx-auto px-3 xs:px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 xs:mb-8 sm:mb-12">
            <h2 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-3 xs:mb-4 sm:mb-6 leading-tight px-2">
              Pregătit pentru transformarea
              <span className="block text-yellow-400">de la zgârieturi la WOW?</span>
            </h2>
            <p className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 mb-4 xs:mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-2">
              Alătură-te sutelor de clienți mulțumiți care aleg 4DETAILING pentru servicii auto premium.
            </p>
            <p className="text-gray-400 max-w-xl mx-auto mb-6 xs:mb-8 sm:mb-12 text-xs xs:text-sm sm:text-base px-2 leading-relaxed">
              Programează-ți acum o vizită și experimentează diferența pe care o face detailing-ul profesional.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col xs:flex-row gap-3 xs:gap-4 sm:gap-6 justify-center items-center mb-8 xs:mb-10 sm:mb-12 md:mb-16 px-2 xs:px-4">
            <button className="group bg-yellow-500 hover:bg-yellow-400 text-black px-4 xs:px-6 sm:px-8 lg:px-10 py-2.5 xs:py-3 sm:py-4 lg:py-5 rounded-lg font-bold text-sm xs:text-base sm:text-lg lg:text-xl transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-500/25 hover:scale-105 flex items-center space-x-1.5 xs:space-x-2 sm:space-x-3 w-full xs:w-auto justify-center">
              <Calendar className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6" />
              <span>Programează-te</span>
              <ArrowRight className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black px-4 xs:px-6 sm:px-8 lg:px-10 py-2.5 xs:py-3 sm:py-4 lg:py-5 rounded-lg font-bold text-sm xs:text-base sm:text-lg lg:text-xl transition-all duration-300 flex items-center space-x-1.5 xs:space-x-2 sm:space-x-3 w-full xs:w-auto justify-center">
              <Phone className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6" />
              <span>Sună acum</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;