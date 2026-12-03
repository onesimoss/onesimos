"use client";

import React from "react";

export default function FeaturesSection() {
  return (
    <section className="relative w-full bg-white pt-12 md:pt-24 pb-20 md:pb-32 px-5 sm:px-8 md:px-12 text-[#0B1B3A] overflow-hidden" id="features">
      {/* Background Soft Ambient Light Accents */}
      <div className="pointer-events-none absolute top-10 left-[-10%] w-[550px] h-[550px] rounded-full bg-[#522DB8]/[0.035] blur-[140px]" />
      <div className="pointer-events-none absolute bottom-10 right-[-5%] w-[500px] h-[500px] rounded-full bg-[#FACC15]/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Mobile Header (Visible on Mobile only, perfectly placed above the expansive image) */}
        <div className="block lg:hidden text-center max-w-xl mx-auto mb-8">
          <p className="text-xs font-black tracking-widest text-[#522DB8] uppercase mb-2.5">
            Designed For Confidence
          </p>
          <h2 className="font-[family-name:var(--font-switzer)] text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1B3A] leading-[1.15]">
            Where Joyful Reading and Confidence Begin
          </h2>
          <p className="mt-3 text-base text-[#0B1B3A]/75 leading-relaxed font-normal px-2">
            Three gentle pillars that empower children ages 3 to 9 to read aloud with enthusiasm, pride, and total safety.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* Expansive 3D Visual Column: Covers full visual canvas on desktop & mobile */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            
            {/* Subtle Radiant Soft Ambient Glow Behind Mother & Child */}
            <div className="absolute w-[90%] h-[90%] rounded-full bg-gradient-to-tr from-[#522DB8]/[0.08] via-[#FAF8F5]/80 to-[#FACC15]/[0.10] blur-3xl -z-10" />

            {/* Main Expansive 3D Visual */}
            <div className="relative w-full flex justify-center items-center">
              <img
                src="/images/mom-child-reading.png"
                alt="Mother and child reading together with tablet"
                className="w-full max-w-[520px] sm:max-w-[580px] lg:max-w-[640px] xl:max-w-[680px] h-auto object-contain select-none drop-shadow-[0_25px_50px_rgba(82,45,184,0.12)] transition-transform duration-500 hover:scale-[1.015]"
                loading="eager"
                decoding="async"
              />

              {/* Floating Tactile Micro-Pill 1: Speech Feedback */}
              <div className="flex absolute top-3 sm:top-6 left-1 sm:left-4 bg-white/95 backdrop-blur-md px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl shadow-[0_12px_32px_rgba(11,27,58,0.12)] border border-black/[0.06] items-center gap-2.5 z-20 transition-transform hover:scale-105">
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#34C759]/15 text-[#34C759] flex items-center justify-center flex-shrink-0">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div className="text-left">
                  <span className="block text-[10px] sm:text-[11px] font-extrabold text-[#0B1B3A] uppercase tracking-wider">Speech Feedback</span>
                  <span className="block text-[11px] sm:text-xs font-bold text-[#522DB8]">Continuous Sync</span>
                </div>
              </div>

              {/* Floating Tactile Micro-Pill 2: 100% Private */}
              <div className="flex absolute bottom-4 sm:bottom-8 right-1 sm:right-4 bg-white/95 backdrop-blur-md px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl shadow-[0_12px_32px_rgba(11,27,58,0.12)] border border-black/[0.06] items-center gap-2.5 z-20 transition-transform hover:scale-105">
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#522DB8]/15 text-[#522DB8] flex items-center justify-center flex-shrink-0">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div className="text-left">
                  <span className="block text-[10px] sm:text-[11px] font-extrabold text-[#0B1B3A] uppercase tracking-wider">100% Private</span>
                  <span className="block text-[11px] sm:text-xs font-bold text-[#34C759]">No Audio Stored</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (Desktop Header + 3 Seamless Blended Pillar Cards) */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            {/* Desktop Header */}
            <div className="hidden lg:block mb-8 xl:mb-10 text-left">
              <p className="text-xs font-black tracking-widest text-[#522DB8] uppercase mb-3">
                Designed For Confidence
              </p>
              <h2 className="font-[family-name:var(--font-switzer)] text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-[#0B1B3A] leading-[1.12]">
                Where Joyful Reading and Confidence Begin
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#0B1B3A]/75 leading-relaxed font-normal">
                Three gentle pillars that empower children ages 3 to 9 to read aloud with enthusiasm, pride, and total safety.
              </p>
            </div>

            {/* 3 Blended Seamless Pillar Cards */}
            <div className="flex flex-col gap-3.5 sm:gap-4.5">
              
              {/* Pillar 1: Speech Evaluation */}
              <div className="group p-5 sm:p-6 rounded-[26px] sm:rounded-[30px] bg-gradient-to-r from-white/95 via-white/80 to-[#FAFBFD]/60 backdrop-blur-md border border-black/[0.045] shadow-[0_4px_20px_rgba(11,27,58,0.03)] hover:shadow-[0_16px_36px_rgba(82,45,184,0.07)] hover:border-[#522DB8]/15 transition-all duration-300 flex items-center gap-4 sm:gap-6">
                <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-2xl bg-gradient-to-tr from-[#522DB8]/10 to-[#522DB8]/[0.02] flex-shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shadow-inner">
                  <img
                    src="/images/icons/microphone-3d.png"
                    alt="Speech Evaluation Icon"
                    className="w-10 h-10 sm:w-14 sm:h-14 object-contain drop-shadow-sm"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-[family-name:var(--font-switzer)] text-base sm:text-lg lg:text-xl font-bold text-[#0B1B3A] tracking-tight">
                      Speech Evaluation
                    </h3>
                    <span className="text-[10px] sm:text-[11px] font-extrabold text-[#522DB8] bg-[#522DB8]/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      Real Time
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm lg:text-[15px] leading-relaxed text-[#0B1B3A]/70 font-normal">
                    Responsive voice recognition listens as your child reads aloud and provides encouraging, gentle feedback.
                  </p>
                </div>
              </div>

              {/* Pillar 2: Adaptive Chapters */}
              <div className="group p-5 sm:p-6 rounded-[26px] sm:rounded-[30px] bg-gradient-to-r from-white/95 via-white/80 to-[#FAFBFD]/60 backdrop-blur-md border border-black/[0.045] shadow-[0_4px_20px_rgba(11,27,58,0.03)] hover:shadow-[0_16px_36px_rgba(82,45,184,0.07)] hover:border-[#FACC15]/30 transition-all duration-300 flex items-center gap-4 sm:gap-6">
                <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-2xl bg-gradient-to-tr from-[#FACC15]/20 to-[#FACC15]/[0.03] flex-shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shadow-inner">
                  <img
                    src="/images/icons/storybook-3d.png"
                    alt="Adaptive Chapters Icon"
                    className="w-10 h-10 sm:w-14 sm:h-14 object-contain drop-shadow-sm"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-[family-name:var(--font-switzer)] text-base sm:text-lg lg:text-xl font-bold text-[#0B1B3A] tracking-tight">
                      Adaptive Chapters
                    </h3>
                    <span className="text-[10px] sm:text-[11px] font-extrabold text-[#0B1B3A] bg-[#FACC15]/30 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      Personalized
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm lg:text-[15px] leading-relaxed text-[#0B1B3A]/70 font-normal">
                    Story chapters dynamically adapt to your childs reading pace, interests, and expanding vocabulary.
                  </p>
                </div>
              </div>

              {/* Pillar 3: Parent Protection */}
              <div className="group p-5 sm:p-6 rounded-[26px] sm:rounded-[30px] bg-gradient-to-r from-white/95 via-white/80 to-[#FAFBFD]/60 backdrop-blur-md border border-black/[0.045] shadow-[0_4px_20px_rgba(11,27,58,0.03)] hover:shadow-[0_16px_36px_rgba(82,45,184,0.07)] hover:border-[#34C759]/20 transition-all duration-300 flex items-center gap-4 sm:gap-6">
                <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-2xl bg-gradient-to-tr from-emerald-100/70 to-emerald-50/20 flex-shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shadow-inner">
                  <img
                    src="/images/icons/shield-3d.png"
                    alt="Parent Protection Icon"
                    className="w-10 h-10 sm:w-14 sm:h-14 object-contain drop-shadow-sm"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-[family-name:var(--font-switzer)] text-base sm:text-lg lg:text-xl font-bold text-[#0B1B3A] tracking-tight">
                      Parent Protection
                    </h3>
                    <span className="text-[10px] sm:text-[11px] font-extrabold text-[#34C759] bg-[#34C759]/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      COPPA Safe
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm lg:text-[15px] leading-relaxed text-[#0B1B3A]/70 font-normal">
                    100% Parent PIN protection ensures a safe, private, ad free sanctuary for every reading moment.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
