import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Mihai Georgescu',
      location: 'București, Romania',
      rating: 5,
      text: '4DETAILING a transformat complet BMW-ul meu. Polish-ul în 2 pași și ceramica pe caroserie sunt incredibile. Chiar de la zgârieturi la WOW!',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      verified: true
    },
    {
      name: 'Ana Popescu',
      location: 'București, Romania',
      rating: 5,
      text: 'Retapițarea plafonului și ceramica pe piele au făcut interiorul să arate ca nou. Atenția la detalii este impresionantă. Recomand cu încredere!',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      verified: true
    },
    {
      name: 'Cristian Marinescu',
      location: 'București, Romania',
      rating: 5,
      text: 'Revopsitul scaunului șofer a fost perfect executat. Echipa de la 4DETAILING sunt adevărați profesioniști. Rezultatul a depășit așteptările!',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      verified: true
    }
  ];

  return (
    <section className="py-8 xs:py-10 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-b from-[#0A0A0A] via-[#1A1A1A] to-[#0F0F0F] relative overflow-hidden border-t border-[#333333]/50">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Testimonial themed elements */}
        <div className="absolute top-10 left-1/4 xs:top-20 w-16 h-16 xs:w-24 xs:h-24 bg-[#FFD329]/8 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-16 right-1/4 xs:bottom-32 w-20 h-20 xs:w-32 xs:h-32 bg-[#C0C0C0]/6 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-14 h-14 xs:w-20 xs:h-20 bg-[#FFD329]/6 rounded-full blur-xl animate-pulse delay-500"></div>
        
        {/* Subtle star pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FFD329' fill-opacity='0.1'%3E%3Cpath d='M30 10l2.5 7.5h7.5l-6 4.5 2.5 7.5-6-4.5-6 4.5 2.5-7.5-6-4.5h7.5z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}></div>
        </div>
      </div>
      
      <div className="container mx-auto px-3 xs:px-4 sm:px-6">
        <div className="text-center mb-8 xs:mb-12 sm:mb-16">
          <h2 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 xs:mb-4 sm:mb-6 relative z-10 px-2">
            Ce spun <span className="text-[#FFD329]">clienții noștri</span>
          </h2>
          <p className="text-sm xs:text-base sm:text-lg lg:text-xl text-[#C0C0C0] max-w-3xl mx-auto px-2 relative z-10 leading-relaxed">
            Nu ne lua doar pe cuvânt. Iată impresiile celor care ne-au ales și au rămas pe deplin mulțumiți.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 xs:gap-4 sm:gap-6 max-w-6xl mx-auto mb-6 xs:mb-8 sm:mb-12 relative z-10">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="group bg-[#1C1C1C]/90 backdrop-blur-sm p-4 xs:p-6 sm:p-8 rounded-3xl border border-[#333333] hover:border-[#FFD329]/50 hover:shadow-xl hover:shadow-[#FFD329]/15 transition-all duration-300 relative hover:transform hover:scale-[1.02]"
            >
              {/* Profile Section */}
              <div className="flex items-center mb-3 xs:mb-4 sm:mb-6">
                <div className="relative">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-10 h-10 xs:w-12 xs:h-12 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-[#333333]"
                  />
                  {testimonial.verified && (
                    <div className="absolute -bottom-0.5 -right-0.5 xs:-bottom-1 xs:-right-1 w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 bg-[#FFD329] rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 xs:w-2.5 xs:h-2.5 sm:w-3 sm:h-3 bg-black rounded-full flex items-center justify-center">
                        <div className="w-0.5 h-0.5 xs:w-1 xs:h-1 sm:w-1.5 sm:h-1.5 bg-[#FFD329] rounded-full"></div>
                      </div>
                    </div>
                  )}
                </div>
                <div className="ml-2 xs:ml-3 sm:ml-4">
                  <h4 className="text-white group-hover:text-[#FFD329] font-bold text-sm xs:text-base sm:text-lg transition-colors duration-300">{testimonial.name}</h4>
                  <p className="text-[#C0C0C0] text-xs">{testimonial.location}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center mb-3 xs:mb-4 sm:mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5 text-[#FFD329] fill-current group-hover:text-[#FFD329]/80 transition-colors duration-300" />
                ))}
              </div>

              {/* Testimonial Text */}
              <div className="relative">
                <p className="text-[#C0C0C0] group-hover:text-white leading-relaxed italic transition-colors duration-300 text-xs xs:text-sm sm:text-base">
                  "{testimonial.text}"
                </p>
                {/* Decorative quote marks */}
                <div className="absolute -bottom-0.5 -right-0.5 xs:-bottom-1 xs:-right-1 sm:-bottom-2 sm:-right-2 text-2xl xs:text-4xl sm:text-6xl text-[#333333] group-hover:text-[#FFD329]/20 font-serif leading-none select-none pointer-events-none transition-colors duration-300">
                  "
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google Reviews Section */}
        <div className="text-center">
          <div className="inline-flex items-center bg-[#333333]/80 backdrop-blur-sm px-3 xs:px-4 sm:px-8 py-2.5 xs:py-3 sm:py-4 rounded-2xl border border-[#333333] hover:border-[#FFD329]/30 transition-all duration-300">
            <div className="flex flex-col xs:flex-row items-center space-y-1.5 xs:space-y-0 xs:space-x-3 sm:space-x-4">
              {/* Google Logo */}
              <div className="flex items-center space-x-1.5 xs:space-x-2">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" 
                  alt="Google"
                  className="w-5 h-5 xs:w-6 xs:h-6 sm:w-8 sm:h-8"
                />
                <span className="text-white font-semibold text-xs xs:text-sm sm:text-base">Google Reviews</span>
              </div>
              
              {/* Rating */}
              <div className="flex items-center space-x-1.5 xs:space-x-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5 text-[#FFD329] fill-current" />
                  ))}
                </div>
                <span className="text-white font-bold text-base xs:text-lg sm:text-xl">5.0</span>
                <span className="text-[#C0C0C0] text-xs xs:text-sm sm:text-base">(50+ reviews)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom border separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFD329]/30 to-transparent"></div>
    </section>
  );
};

export default Testimonials;