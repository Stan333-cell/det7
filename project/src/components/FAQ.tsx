import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Ce servicii oferă 4DETAILING?',
      answer: 'Oferim detailing interior/exterior complet, polish exterior în 2 pași, polish faruri, retapițare plafon, spălătorie interior/exterior, ceramică pe piele și caroserie, revopsit scaun șofer și polish trimuri interioare.'
    },
    {
      question: 'Unde vă aflați și cum pot programa?',
      answer: 'Ne găsești pe Str. Someș Nr. 2C, București. Pentru programare, sună la 0757063376 sau trimite DM. Suntem ușor accesibili din toată capitala.'
    },
    {
      question: 'Ce înseamnă "de la zgârieturi la WOW"?',
      answer: 'Transformăm imperfecțiunile în perfecțiune! Prin polish-ul nostru în 2 pași și aplicarea ceramicii, eliminăm zgârieturile și imperfecțiunile, oferind un luciu impecabil care te va uimi.'
    },
    {
      question: 'Cât costă serviciile și cât durează?',
      answer: 'Pachetele noastre încep de la 150 RON (Bronze - 2-3 ore), 250 RON (Silver - 4-5 ore) și 400 RON (Gold - 6-8 ore). Toate includ rezultat garantat și atenție maximă la detalii.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-8 xs:py-10 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-br from-[#0F0F0F] via-[#1A1A1A] to-[#0A0A0A] relative overflow-hidden border-t border-[#333333]/50">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* FAQ themed floating elements */}
        <div className="absolute top-8 right-8 xs:top-16 xs:right-16 w-12 h-12 xs:w-20 xs:h-20 bg-[#FFD329]/8 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-10 left-10 xs:bottom-20 xs:left-20 w-18 h-18 xs:w-28 xs:h-28 bg-[#C0C0C0]/6 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-10 h-10 xs:w-16 xs:h-16 bg-[#FFD329]/6 rounded-full blur-xl animate-pulse delay-700"></div>
        
        {/* Subtle question mark pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FFD329' fill-opacity='0.1'%3E%3Ctext x='20' y='40' font-family='Arial' font-size='30' font-weight='bold'%3E?%3C/text%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}></div>
        </div>
      </div>
      
      <div className="container mx-auto px-3 xs:px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 xs:mb-12 sm:mb-16">
            <h2 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 xs:mb-4 sm:mb-6 relative z-10 px-2">
              Întrebări <span className="text-[#FFD329]">frecvente</span>
            </h2>
            <p className="text-sm xs:text-base sm:text-lg lg:text-xl text-[#C0C0C0] px-2 relative z-10 leading-relaxed">
              Găsește răspunsurile la cele mai comune întrebări legate de serviciile și procesul nostru de detailing.
            </p>
          </div>

          <div className="space-y-2 xs:space-y-3 sm:space-y-4 relative z-10">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-black/70 backdrop-blur-sm border border-[#1C1C1C] rounded-2xl overflow-hidden hover:border-[#FFD329]/50 hover:shadow-lg hover:shadow-[#FFD329]/10 transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-3 xs:px-4 sm:px-6 lg:px-8 py-3 xs:py-4 sm:py-5 lg:py-6 text-left flex items-center justify-between hover:bg-[#1C1C1C]/30 transition-colors"
                >
                  <h3 className="text-sm xs:text-base sm:text-lg font-semibold text-white pr-2 xs:pr-3 sm:pr-4">
                    {faq.question}
                  </h3>
                  {openIndex === index ? (
                    <ChevronUp className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-[#FFD329] flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-[#C0C0C0] flex-shrink-0" />
                  )}
                </button>
                
                {openIndex === index && (
                  <div className="px-3 xs:px-4 sm:px-6 lg:px-8 pb-3 xs:pb-4 sm:pb-5 lg:pb-6">
                    <div className="border-t border-[#1C1C1C] pt-3 xs:pt-4 sm:pt-5 lg:pt-6">
                      <p className="text-[#C0C0C0] leading-relaxed text-xs xs:text-sm sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 xs:mt-10 sm:mt-12 md:mt-16">
            <div className="relative bg-gradient-to-br from-[#1C1C1C]/95 to-[#0F0F0F]/95 backdrop-blur-sm rounded-3xl p-4 xs:p-6 sm:p-8 lg:p-10 border border-[#333333] hover:border-[#FFD329]/30 transition-all duration-500 overflow-hidden group">
              {/* Background decorative elements */}
              <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                <div className="absolute top-2 right-2 xs:top-4 xs:right-4 w-10 h-10 xs:w-16 xs:h-16 bg-[#FFD329]/20 rounded-full blur-xl animate-pulse"></div>
                <div className="absolute bottom-2 left-2 xs:bottom-4 xs:left-4 w-8 h-8 xs:w-12 xs:h-12 bg-[#C0C0C0]/15 rounded-full blur-lg animate-pulse delay-700"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-14 h-14 xs:w-20 xs:h-20 bg-[#FFD329]/10 rounded-full blur-2xl animate-pulse delay-300"></div>
              </div>
              
              <div className="relative z-10 text-center">
                {/* Icon */}
                <div className="w-12 h-12 xs:w-16 xs:h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#FFD329] to-[#FFA500] rounded-2xl flex items-center justify-center mx-auto mb-3 xs:mb-4 sm:mb-6 shadow-lg group-hover:shadow-[#FFD329]/25 group-hover:scale-110 transition-all duration-300">
                  <svg className="w-6 h-6 xs:w-8 xs:h-8 sm:w-10 sm:h-10 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                
                {/* Title */}
                <h3 className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2 xs:mb-3 sm:mb-4 group-hover:text-[#FFD329] transition-colors duration-300 px-2">
                  Mai ai și alte întrebări?
                </h3>
                
                {/* Description */}
                <p className="text-[#C0C0C0] group-hover:text-white mb-4 xs:mb-6 sm:mb-8 text-xs xs:text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto transition-colors duration-300 px-2">
                  Echipa noastră de experți este gata să răspundă la toate întrebările tale despre serviciile de detailing. 
                  <span className="block mt-2 text-[#FFD329] font-semibold">Contactează-ne pentru o consultație gratuită!</span>
                </p>
                
                {/* Contact Options */}
                <div className="flex flex-col xs:flex-row gap-2 xs:gap-3 sm:gap-4 justify-center items-center">
                  <button className="group/btn bg-gradient-to-r from-[#FFD329] to-[#FFA500] hover:from-[#FFA500] hover:to-[#FFD329] text-black px-4 xs:px-6 sm:px-8 py-2.5 xs:py-3 sm:py-4 rounded-xl font-bold text-xs xs:text-sm sm:text-base transition-all duration-300 hover:shadow-lg hover:shadow-[#FFD329]/25 hover:scale-105 flex items-center space-x-1.5 xs:space-x-2 w-full xs:w-auto justify-center">
                    <svg className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span>Sună acum</span>
                  </button>
                  
                  <button className="group/btn border-2 border-[#FFD329] text-[#FFD329] hover:bg-[#FFD329] hover:text-black px-4 xs:px-6 sm:px-8 py-2.5 xs:py-3 sm:py-4 rounded-xl font-bold text-xs xs:text-sm sm:text-base transition-all duration-300 hover:shadow-lg hover:shadow-[#FFD329]/25 flex items-center space-x-1.5 xs:space-x-2 w-full xs:w-auto justify-center">
                    <svg className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <span>Trimite mesaj</span>
                  </button>
                </div>
                
                {/* Contact Info */}
                <div className="mt-4 xs:mt-6 sm:mt-8 pt-4 xs:pt-6 sm:pt-8 border-t border-[#333333] group-hover:border-[#FFD329]/30 transition-colors duration-300">
                  <div className="flex flex-col xs:flex-row justify-center items-center space-y-2 xs:space-y-0 xs:space-x-4 sm:space-x-8 text-xs xs:text-sm text-[#C0C0C0] group-hover:text-white transition-colors duration-300">
                    <div className="flex items-center space-x-1.5 xs:space-x-2">
                      <svg className="w-3 h-3 xs:w-4 xs:h-4 text-[#FFD329]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span>0757063376</span>
                    </div>
                    <div className="flex items-center space-x-1.5 xs:space-x-2">
                      <svg className="w-3 h-3 xs:w-4 xs:h-4 text-[#FFD329]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="text-center xs:text-left">Str. Someș Nr. 2C, București</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;