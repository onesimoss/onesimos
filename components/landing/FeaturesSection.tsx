"use client";

import React from "react";

export default function FeaturesSection() {
  return (
    <section className="relative w-full bg-white pt-12 md:pt-20 pb-20 md:pb-32 px-5 sm:px-8 md:px-12 text-[#0B1B3A] overflow-hidden" id="features">
      {/* Background Soft Ambient Light Accents */}
      <div className="pointer-events-none absolute top-12 left-[-10%] w-[600px] h-[600px] rounded-full bg-[#522DB8]/[0.03] blur-[150px]" />
      <div className="pointer-events-none absolute bottom-12 right-[-5%] w-[550px] h-[550px] rounded-full bg-[#FACC15]/[0.05] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Mobile Header (Visible on Mobile only, positioned above the expansive image) */}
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          
          {/* Expansive 3D Visual Column: 7 Cols on Large Screens for Grand Presence */}
          <div className="lg:col-span-7 relative flex items-center justify-center lg:justify-end">
            
            {/* Subtle Warm Radiant Backdrop */}
            <div className="absolute w-[95%] h-[95%] rounded-full bg-gradient-to-tr from-[#522DB8]/[0.06] via-[#FAF8F5]/90 to-[#FACC15]/[0.08] blur-3xl -z-10" />

            {/* Mother and Child Transparent Visual without Bounding Card */}
            <div className="relative w-full flex justify-center items-center">
              <img
                src="/images/mom-child-reading.png"
                alt="Mother and child reading together with tablet"
                className="w-full max-w-[560px] sm:max-w-[620px] lg:max-w-[720px] xl:max-w-[800px] h-auto object-contain select-none drop-shadow-[0_20px_45px_rgba(82,45,184,0.10)] transition-transform duration-500 hover:scale-[1.01]"
                loading="eager"
                decoding="async"
              />

              {/* Floating Tactile Micro-Pill 1: Speech Feedback */}
              <div className="flex absolute top-2 sm:top-6 left-2 sm:left-4 lg:left-2 bg-white/95 backdrop-blur-md px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl shadow-[0_12px_32px_rgba(11,27,58,0.10)] border border-black/[0.06] items-center gap-2.5 z-20 transition-transform hover:scale-105">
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
              <div className="flex absolute bottom-3 sm:bottom-6 right-2 sm:right-6 lg:right-2 bg-white/95 backdrop-blur-md px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl shadow-[0_12px_32px_rgba(11,27,58,0.10)] border border-black/[0.06] items-center gap-2.5 z-20 transition-transform hover:scale-105">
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

          {/* Right Column: Desktop Header + 3 Seamless Blended Pillar Cards */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            
            {/* Desktop Header */}
            <div className="hidden lg:block mb-6 xl:mb-8 text-left">
              <p className="text-xs font-black tracking-widest text-[#522DB8] uppercase mb-2.5">
                Designed For Confidence
              </p>
              <h2 className="font-[family-name:var(--font-switzer)] text-3xl sm:text-4xl lg:text-[40px] xl:text-[44px] font-extrabold tracking-tight text-[#0B1B3A] leading-[1.12]">
                Where Joyful Reading and Confidence Begin
              </h2>
              <p className="mt-3.5 text-base sm:text-[17px] text-[#0B1B3A]/75 leading-relaxed font-normal">
                Three gentle pillars that empower children ages 3 to 9 to read aloud with enthusiasm, pride, and total safety.
              </p>
            </div>

            {/* 3 Blended Seamless Pillar Cards */}
            <div className="flex flex-col gap-3.5 sm:gap-4">
              
              {/* Pillar 1: Speech Evaluation */}
              <div className="group p-5 sm:p-5.5 rounded-[24px] sm:rounded-[28px] bg-gradient-to-r from-white/95 via-white/85 to-[#FAFBFD]/70 backdrop-blur-md border border-black/[0.045] shadow-[0_4px_20px_rgba(11,27,58,0.03)] hover:shadow-[0_16px_36px_rgba(82,45,184,0.07)] hover:border-[#522DB8]/20 transition-all duration-300 flex items-center gap-4 sm:gap-5">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr from-[#522DB8]/10 to-[#522DB8]/[0.02] flex-shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shadow-inner">
                  <img
                    src="/images/icons/microphone-3d.png"
                    alt="Speech Evaluation Icon"
                    className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-[family-name:var(--font-switzer)] text-base sm:text-lg font-bold text-[#0B1B3A] tracking-tight">
                      Speech Evaluation
                    </h3>
                    <span className="text-[10px] sm:text-[11px] font-extrabold text-[#522DB8] bg-[#522DB8]/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      Real Time
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#0B1B3A]/70 font-normal">
                    Responsive voice recognition listens as your child reads aloud and provides encouraging, gentle feedback.
                  </p>
                </div>
              </div>

              {/* Pillar 2: Adaptive Chapters */}
              <div className="group p-5 sm:p-5.5 rounded-[24px] sm:rounded-[28px] bg-gradient-to-r from-white/95 via-white/85 to-[#FAFBFD]/70 backdrop-blur-md border border-black/[0.045] shadow-[0_4px_20px_rgba(11,27,58,0.03)] hover:shadow-[0_16px_36px_rgba(82,45,184,0.07)] hover:border-[#FACC15]/30 transition-all duration-300 flex items-center gap-4 sm:gap-5">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr from-[#FACC15]/20 to-[#FACC15]/[0.03] flex-shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shadow-inner">
                  <img
                    src="/images/icons/storybook-3d.png"
                    alt="Adaptive Chapters Icon"
                    className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-[family-name:var(--font-switzer)] text-base sm:text-lg font-bold text-[#0B1B3A] tracking-tight">
                      Adaptive Chapters
                    </h3>
                    <span className="text-[10px] sm:text-[11px] font-extrabold text-[#0B1B3A] bg-[#FACC15]/30 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      Personalized
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#0B1B3A]/70 font-normal">
                    Story chapters dynamically adapt to your childs reading pace, interests, and expanding vocabulary.
                  </p>
                </div>
              </div>

              {/* Pillar 3: Parent Protection */}
              <div className="group p-5 sm:p-5.5 rounded-[24px] sm:rounded-[28px] bg-gradient-to-r from-white/95 via-white/85 to-[#FAFBFD]/70 backdrop-blur-md border border-black/[0.045] shadow-[0_4px_20px_rgba(11,27,58,0.03)] hover:shadow-[0_16px_36px_rgba(82,45,184,0.07)] hover:border-[#34C759]/20 transition-all duration-300 flex items-center gap-4 sm:gap-5">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr from-emerald-100/70 to-emerald-50/20 flex-shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shadow-inner">
                  <img
                    src="/images/icons/shield-3d.png"
                    alt="Parent Protection Icon"
                    className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-[family-name:var(--font-switzer)] text-base sm:text-lg font-bold text-[#0B1B3A] tracking-tight">
                      Parent Protection
                    </h3>
                    <span className="text-[10px] sm:text-[11px] font-extrabold text-[#34C759] bg-[#34C759]/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      COPPA Safe
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#0B1B3A]/70 font-normal">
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
