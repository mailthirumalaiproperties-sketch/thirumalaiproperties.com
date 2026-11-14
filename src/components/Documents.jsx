import React from 'react';
import footerImg from '../assets/footer.png';
import { useContent } from '../content';

const SERVICE_ICONS = [
  <svg key="0" viewBox="0 0 24 24" className="w-9 h-9 text-[#D49D0E] stroke-current stroke-[1.5] fill-none" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="9" y1="12" x2="13" y2="12" strokeWidth="1.5" />
    <line x1="9" y1="16" x2="11" y2="16" strokeWidth="1.5" />
    <path d="M16 11.5l1.5-1.5a1.06 1.06 0 0 1 1.5 0v0a1.06 1.06 0 0 1 0 1.5l-1.5 1.5M16 11.5L12.5 15H11v-1.5l3.5-3.5" strokeWidth="1.5" />
  </svg>,
  <svg key="1" viewBox="0 0 24 24" className="w-9 h-9 text-[#D49D0E] stroke-current stroke-[1.5] fill-none" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <rect x="13" y="14" width="6" height="5" rx="1" strokeWidth="1.5" />
    <path d="M16 14v-3" strokeWidth="1.5" />
    <circle cx="16" cy="11" r="1.5" />
  </svg>,
  <svg key="2" viewBox="0 0 24 24" className="w-9 h-9 text-[#D49D0E] stroke-current stroke-[1.5] fill-none" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="3" width="12" height="18" rx="2" />
    <path d="M9 7h6M9 11h6M9 15h3" strokeWidth="1.5" />
    <path d="M14 15l2 2 3-3" strokeWidth="1.5" />
  </svg>,
  <svg key="3" viewBox="0 0 24 24" className="w-9 h-9 text-[#D49D0E] stroke-current stroke-[1.5] fill-none" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <circle cx="16" cy="15" r="2" />
    <path d="M16 17l1.5 2.5-1.5-1-1.5 1z" />
  </svg>,
  <svg key="4" viewBox="0 0 24 24" className="w-9 h-9 text-[#D49D0E] stroke-current stroke-[1.5] fill-none" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>,
];

const WHY_ICONS = [
  <svg key="0" viewBox="0 0 24 24" className="w-8 h-8 text-[#D49D0E] stroke-current stroke-[1.5] fill-none" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" strokeWidth="2" />
  </svg>,
  <svg key="1" viewBox="0 0 24 24" className="w-8 h-8 text-[#D49D0E] stroke-current stroke-[1.5] fill-none" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" strokeWidth="2" />
    <line x1="16" y1="17" x2="8" y2="17" strokeWidth="2" />
    <circle cx="17" cy="18" r="2.5" className="fill-[#FAF7F0] stroke-[#D49D0E]" strokeWidth="1.5" />
  </svg>,
  <svg key="2" viewBox="0 0 24 24" className="w-8 h-8 text-[#D49D0E] stroke-current stroke-[1.5] fill-none" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" strokeWidth="2" />
  </svg>,
  <svg key="3" viewBox="0 0 24 24" className="w-8 h-8 text-[#D49D0E] stroke-current stroke-[1.5] fill-none" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    <circle cx="12" cy="16" r="1" fill="currentColor" />
  </svg>,
];

const HANDLED_ICONS = [
  <svg key="0" viewBox="0 0 24 24" className="w-6.5 h-6.5 text-[#D49D0E] stroke-current stroke-[1.5] fill-none" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <path d="M9 15l2 2 4-4" strokeWidth="1.5" />
  </svg>,
  <svg key="1" viewBox="0 0 24 24" className="w-6.5 h-6.5 text-[#D49D0E] stroke-current stroke-[1.5] fill-none" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="3" width="12" height="18" rx="2" />
    <circle cx="15" cy="15" r="2.5" />
    <path d="M15 12.5v2.5M15 15h2" strokeWidth="1" />
  </svg>,
  <svg key="2" viewBox="0 0 24 24" className="w-6.5 h-6.5 text-[#D49D0E] stroke-current stroke-[1.5] fill-none" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="5" r="3" />
    <circle cx="6" cy="19" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="M12 8v4M12 12H6v4M12 12h6v4" />
  </svg>,
  <svg key="3" viewBox="0 0 24 24" className="w-6.5 h-6.5 text-[#D49D0E] stroke-current stroke-[1.5] fill-none" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="9" y1="12" x2="15" y2="12" strokeWidth="1.5" />
    <line x1="9" y1="16" x2="15" y2="16" strokeWidth="1.5" />
  </svg>,
  <svg key="4" viewBox="0 0 24 24" className="w-6.5 h-6.5 text-[#D49D0E] stroke-current stroke-[1.5] fill-none" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <rect x="9" y="13" width="6" height="5" rx="1" strokeWidth="1.5" />
  </svg>,
  <svg key="5" viewBox="0 0 24 24" className="w-6.5 h-6.5 text-[#D49D0E] stroke-current stroke-[1.5] fill-none" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="9" y1="12" x2="13" y2="12" strokeWidth="1.5" />
    <path d="M16 11.5l1.5-1.5a1.06 1.06 0 0 1 1.5 0v0a1.06 1.06 0 0 1 0 1.5l-1.5 1.5M16 11.5L12.5 15H11v-1.5l3.5-3.5" strokeWidth="1.5" />
  </svg>,
];

const STEP_ICONS = [
  <svg key="0" viewBox="0 0 24 24" className="w-8 h-8 text-[#5C4033] stroke-current stroke-[1.5] fill-none" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>,
  <svg key="1" viewBox="0 0 24 24" className="w-8 h-8 text-[#5C4033] stroke-current stroke-[1.5] fill-none" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="9" y1="12" x2="13" y2="12" strokeWidth="1.5" />
    <line x1="9" y1="16" x2="11" y2="16" strokeWidth="1.5" />
    <path d="M16 11.5l1.5-1.5a1.06 1.06 0 0 1 1.5 0v0a1.06 1.06 0 0 1 0 1.5l-1.5 1.5M16 11.5L12.5 15H11v-1.5l3.5-3.5" strokeWidth="1.5" />
  </svg>,
  <svg key="2" viewBox="0 0 24 24" className="w-8 h-8 text-[#5C4033] stroke-current stroke-[1.5] fill-none" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="3" width="12" height="18" rx="2" />
    <path d="M9 7h6M9 11h6M9 15h3" strokeWidth="1.5" />
    <path d="M14 15l2 2 3-3" strokeWidth="1.5" />
  </svg>,
  <svg key="3" viewBox="0 0 24 24" className="w-8 h-8 text-[#5C4033] stroke-current stroke-[1.5] fill-none" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 22a7 7 0 0 0 7-7h-14a7 7 0 0 0 7 7z" />
    <path d="M12 15V3" strokeWidth="1.5" />
    <path d="M8 3h8" strokeWidth="1.5" />
  </svg>,
  <svg key="4" viewBox="0 0 24 24" className="w-8 h-8 text-[#5C4033] stroke-current stroke-[1.5] fill-none" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" strokeWidth="2" />
  </svg>,
];

export default function Documents({ setActiveTab }) {
  const c = useContent('documents');

  return (
    <div className="w-full bg-white min-h-screen">
      
      {/* 1. Header Hero Banner */}
      <section className="relative w-full overflow-hidden bg-white flex items-start pt-4 sm:pt-6 lg:pt-8 pb-8 md:pb-12">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-6 flex flex-col z-10 animate-fade-in-up">
              <span className="text-xs sm:text-sm font-bold tracking-[0.2em] text-[#D49D0E] uppercase mb-2">
                {c.hero.tag}
              </span>
              
              <h1 className="text-serif text-4xl sm:text-5xl md:text-[3.4rem] font-bold tracking-tight text-[#281B10] mb-2 leading-none uppercase">
                {c.hero.titleLine1} <br />
                <span className="text-[#D49D0E]">{c.hero.titleLine2}</span> <br />
                {c.hero.titleLine3}
              </h1>
              
              {/* Divider Line */}
              <div className="flex items-center gap-1.5 mb-4">
                <span className="h-[2px] w-12 bg-[#D49D0E]"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#D49D0E]"></span>
              </div>
              
              <p className="text-sm sm:text-base font-semibold text-black mb-5 max-w-md leading-relaxed">
                {c.hero.text}
              </p>
              
              {/* Call to Actions Buttons */}
              <div className="flex flex-wrap gap-4 items-center">
                <a
                  href="#services-list"
                  onClick={(e) => {
                    e.preventDefault();
                    const element = document.getElementById('services-list');
                    if (element) {
                      const offset = 100; // Account for the sticky navbar height
                      const bodyRect = document.body.getBoundingClientRect().top;
                      const elementRect = element.getBoundingClientRect().top;
                      const elementPosition = elementRect - bodyRect;
                      const offsetPosition = elementPosition - offset;

                      window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                      });
                    }
                  }}
                  className="flex items-center justify-center gap-2.5 bg-[#E5A900] hover:bg-[#C99100] active:scale-98 text-white px-6 sm:px-8 py-3.5 rounded-lg font-bold text-sm tracking-wider shadow-sm transition-all duration-300"
                >
                  <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                  <span>{c.hero.primaryButton}</span>
                </a>
                
                <a
                  href="#contact"
                  onClick={(e) => {
                    if (setActiveTab) {
                      e.preventDefault();
                      sessionStorage.setItem('contactSubject', 'Document Registration Enquiry');
                      sessionStorage.setItem('scrollToForm', 'true');
                      setActiveTab('Contact');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className="flex items-center justify-center gap-2.5 bg-white hover:bg-stone-50 active:scale-98 text-[#D49D0E] border-[1.5px] border-[#D49D0E] px-6 sm:px-8 py-3.5 rounded-lg font-bold text-sm tracking-wider shadow-sm transition-all duration-300"
                >
                  <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>{c.hero.secondaryButton}</span>
                </a>
              </div>
            </div>

            {/* Right Graphic Space Spacer */}
            <div className="lg:col-span-6 hidden lg:block" />
          </div>
        </div>

        {/* Desktop Image Block */}
        <div className="absolute right-0 top-0 bottom-0 w-[58%] xl:w-[56%] z-0 hidden lg:block overflow-hidden animate-scale-in pointer-events-none">
          <div className="relative w-full h-full text-stone-700">
            <img
              src={c.hero.image}
              alt="Document Registration & Writing Services"
              className="w-full h-full object-cover object-center"
            />
            {/* Soft gradient fade overlay to merge with white background */}
            <div className="absolute inset-y-0 left-0 w-64 bg-gradient-to-r from-white via-white/70 to-transparent pointer-events-none"></div>
            
            {/* Gold Bottom Sweeping Wave Overlay */}
            <svg 
              className="absolute -bottom-[1px] -right-[1px] w-[calc(100%+2px)] h-[28%] pointer-events-none z-10" 
              viewBox="0 0 800 280" 
              preserveAspectRatio="none" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* White Bottom Wave Overlay (Starting from x=150) */}
              <path d="M 150 280 C 350 280, 550 195, 810 30 L 810 295 L 150 295 Z" fill="white" />
              
              {/* Gold Stroke Ribbon Overlay (Starting from x=150) */}
              <path d="M 150 280 C 350 280, 550 195, 810 30" stroke="#F5BC04" strokeWidth="8" fill="none" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </section>

      {/* 2. Why Choose Section (Value Propositions) */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="flex flex-col items-center mb-10 text-center">
            <h2 className="text-serif text-2.5xl font-bold tracking-tight text-[#D49D0E] uppercase">
              {c.whyChoose.title}
            </h2>
            <div className="flex items-center gap-1 mt-4">
              <span className="h-[2.5px] w-12 bg-[#D49D0E] rounded-l-full"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#D49D0E]"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D49D0E]"></span>
              <span className="w-1 h-1 rounded-full bg-[#D49D0E]"></span>
            </div>
          </div>

          {/* 4 Value Proposition Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-0 mt-14 pb-4">
            
            {c.whyChoose.items.map((item, idx) => (
              <div key={idx} className="relative flex flex-col items-center text-center px-6">
                <div className="w-18 h-18 rounded-full bg-[#FFF7E8] flex items-center justify-center mb-5 hover:scale-105 transition-transform duration-300">
                  {WHY_ICONS[idx % WHY_ICONS.length]}
                </div>
                <h3 className="text-lg font-bold text-stone-900 mb-2">{item.title}</h3>
                <p className="text-sm font-semibold text-stone-500 leading-relaxed max-w-[220px]">
                  {item.desc}
                </p>
                {/* Vertical Divider (Desktop Only) */}
                {idx < c.whyChoose.items.length - 1 && <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[1px] h-20 bg-[#D49D0E]/20 hidden lg:block" />}
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* 3. Services List Section */}
      <section id="services-list" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF7F0]/20">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col items-center mb-16 text-center">
            <h2 className="text-serif text-2.5xl font-bold tracking-tight text-[#D49D0E] uppercase">
              {c.services.title}
            </h2>
            <div className="flex items-center gap-1 mt-4">
              <span className="h-[2.5px] w-12 bg-[#D49D0E] rounded-l-full"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#D49D0E]"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D49D0E]"></span>
              <span className="w-1 h-1 rounded-full bg-[#D49D0E]"></span>
            </div>
          </div>

          {/* Grid Layout of Document Types (5 Columns) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-12">
            {c.services.items.map((service, index) => (
              <div 
                key={index}
                className="bg-[#FFFDF9]/60 border border-[#D49D0E]/10 p-6 rounded-[2rem] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group"
              >
                {/* Icon Wrapper centered */}
                <div className="w-16 h-16 rounded-full flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300">
                  {SERVICE_ICONS[index % SERVICE_ICONS.length]}
                </div>

                <h3 className="text-base font-bold text-stone-900 mb-3 tracking-tight">
                  {service.title}
                </h3>
                
                <p className="text-xs font-semibold text-stone-500 leading-relaxed flex-grow">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>
      {/* 3.2. Documents We Handle Section */}
      <section className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-white border-t border-stone-50">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col items-center mb-10 text-center">
            <h2 className="text-serif text-2.5xl font-bold tracking-tight text-[#D49D0E] uppercase">
              {c.handled.title}
            </h2>
            <div className="flex items-center gap-1 mt-4">
              <span className="h-[2.5px] w-12 bg-[#D49D0E] rounded-l-full"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#D49D0E]"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D49D0E]"></span>
              <span className="w-1 h-1 rounded-full bg-[#D49D0E]"></span>
            </div>
          </div>

          {/* 6-Column Pill Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-12">
            
            {c.handled.items.map((name, idx) => (
              <div key={idx} className="relative flex items-center justify-between">
                <div className="bg-[#FFFDF9]/60 border border-[#D49D0E]/10 px-5 py-4 rounded-[1.25rem] flex items-center gap-3.5 shadow-sm hover:shadow-md transition-all duration-300 w-full justify-start group">
                  <div className="flex-shrink-0 text-[#D49D0E] group-hover:scale-105 transition-transform">
                    {HANDLED_ICONS[idx % HANDLED_ICONS.length]}
                  </div>
                  <span className="text-sm font-bold text-stone-900 leading-tight">
                    {name}
                  </span>
                </div>
                {/* Divider (Desktop Only) */}
                {idx < c.handled.items.length - 1 && <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 w-[1px] h-8 bg-[#D49D0E]/20 z-10" />}
              </div>
            ))}

          </div>
        </div>
      </section>


      {/* 3.5. Our Process Section */}
      <section className="w-full pt-20 pb-10 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col items-center mb-16 text-center">
            <h2 className="text-serif text-2.5xl font-bold tracking-tight text-[#D49D0E] uppercase">
              {c.process.title}
            </h2>
            <div className="flex items-center gap-1 mt-4">
              <span className="h-[2.5px] w-12 bg-[#D49D0E] rounded-l-full"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#D49D0E]"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D49D0E]"></span>
              <span className="w-1 h-1 rounded-full bg-[#D49D0E]"></span>
            </div>
          </div>

          {/* Process Timeline Flow Grid */}
          <div className="relative mt-12">
            {/* Horizontal timeline connector line (Desktop Only) */}
            <div className="absolute top-4 left-[10%] right-[10%] h-[1.5px] bg-[#D49D0E]/20 hidden lg:block z-0"></div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
              
              {c.process.steps.map((step, idx) => (
                <div key={idx} className="flex flex-col items-center group">
                  <div className="w-8 h-8 rounded-full bg-[#E5A900] text-white flex items-center justify-center font-bold text-sm shadow-md mb-6 relative z-20">
                    {idx + 1}
                  </div>
                  <div className="bg-[#FFFDF9]/60 border border-[#D49D0E]/10 p-6 rounded-[2rem] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center w-full min-h-[220px]">
                    <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4 text-[#5C4033] group-hover:scale-105 transition-transform duration-300">
                      {STEP_ICONS[idx % STEP_ICONS.length]}
                    </div>
                    <h3 className="text-base font-bold text-stone-900 mb-2">{step.title}</h3>
                    <p className="text-xs font-semibold text-stone-500 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}

            </div>
          </div>
        </div>
      </section>

      {/* 5. Ready to Buy or Sell Call to Action Banner */}
      <section className="w-full pt-8 pb-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto w-full">
          <div className="relative rounded-2xl md:rounded-[1.5rem] bg-[#D29F13] py-6 px-6 md:px-10 overflow-hidden shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Faint skyline background silhouette */}
            <img 
              src={footerImg} 
              alt="City skyline background" 
              className="absolute right-0 bottom-0 h-full w-[45%] object-cover object-left opacity-[0.08] pointer-events-none mix-blend-multiply"
            />

            {/* Left Info Panel */}
            <div className="flex flex-col md:flex-row items-center gap-4 relative z-10 text-white w-full md:w-auto text-center md:text-left">
              
              {/* Phone Badge Circle */}
              <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-md">
                <svg viewBox="0 0 24 24" className="w-6.5 h-6.5 text-[#D29F13] fill-current" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57a1 1 0 00-1.02.24l-2.2 2.2a15.1 15.1 0 01-6.59-6.59l2.2-2.2a1 1 0 00.25-1.02A11.36 11.36 0 008.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1z" />
                </svg>
              </div>

              {/* Text Group */}
              <div className="flex flex-col">
                <h3 className="font-serif text-lg sm:text-[1.25rem] font-extrabold text-[#281B10] leading-tight">
                  {c.cta.title}
                </h3>
                <p className="text-[#281B10]/95 font-semibold text-xs sm:text-[0.875rem] mt-1 leading-relaxed">
                  {c.cta.text}
                </p>
              </div>
            </div>

            {/* Right Action Button */}
            <div className="relative z-10 w-full md:w-auto flex justify-center">
              <a
                href="#contact"
                onClick={(e) => {
                  if (setActiveTab) {
                    e.preventDefault();
                    sessionStorage.setItem('contactSubject', 'Document Registration Enquiry');
                    sessionStorage.setItem('scrollToForm', 'true');
                    setActiveTab('Contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="bg-white hover:bg-stone-50 active:scale-95 text-[#8C5E01] font-extrabold py-3.5 px-7 rounded-xl flex items-center gap-2 shadow-md transition-all duration-300 w-full md:w-auto justify-center text-sm tracking-wide hover:shadow-lg"
              >
                <span>{c.cta.button}</span>
                <svg className="w-4 h-4 text-[#8C5E01] stroke-current stroke-[2.5] fill-none" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
