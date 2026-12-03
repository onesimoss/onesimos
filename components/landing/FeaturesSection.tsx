"use client";

import React from "react";

export default function FeaturesSection() {
  return (
    <section className="relative w-full bg-white pt-16 md:pt-28 pb-20 md:pb-32 px-6 md:px-12 text-[#0B1B3A] overflow-hidden" id="features">
      {/* Background Soft Glow Accents */}
      <div className="pointer-events-none absolute top-1/4 left-[-10%] w-[500px] h-[500px] rounded-full bg-[#522DB8]/5 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 right-[-5%] w-[450px] h-[450px] rounded-full bg-[#FACC15]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Expansive 3D Visual with Floating Badges */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            
            {/* Subtle Radiant Backdrop Behind Character */}
            <div className="absolute w-[80%] h-[80%] rounded-full bg-gradient-to-tr from-[#522DB8]/10 via-[#FAF8F5] to-[#FACC15]/15 blur-2xl -z-10" />

            {/* Main Expansive 3D Image */}
            <div className="relative w-full flex justify-center">
              <img
                src="/images/mom-child-reading.png"
                alt="Mother and child reading together with joy"
                className="w-full max-w-[560px] lg:max-w-[620px] h-auto object-contain select-none drop-shadow-[0_25px_45px_rgba(82,45,184,0.12)] transition-transform duration-500 hover:scale-[1.02]"
                loading="lazy"
                decoding="async"
              />

              {/* Floating Tactile Micro-Pill 1 */}
              <div className="hidden sm:flex absolute -top-2 left-4 md:left-2 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-[0_12px_30px_rgba(11,27,58,0.12)] border border-black/[0.06] items-center gap-2.5 animate-bounce [animation-duration:6s]">
                <div className="w-7 h-7 rounded-full bg-[#34C759]/15 text-[#34C759] flex items-center justify-center flex-shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div className="text-left">
                  <span className="block text-[11px] font-bold text-[#0B1B3A] uppercase tracking-wide">Speech Feedback</span>
                  <span className="block text-xs font-semibold text-[#522DB8]">Continuous Sync</span>
                </div>
              </div>

              {/* Floating Tactile Micro-Pill 2 */}
              <div className="hidden sm:flex absolute bottom-6 right-2 md:-right-2 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-[0_12px_30px_rgba(11,27,58,0.12)] border border-black/[0.06] items-center gap-2.5 animate-bounce [animation-duration:8s]">
                <div className="w-7 h-7 rounded-full bg-[#522DB8]/15 text-[#522DB8] flex items-center justify-center flex-shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div className="text-left">
                  <span className="block text-[11px] font-bold text-[#0B1B3A] uppercase tracking-wide">100% Private</span>
                  <span className="block text-xs font-semibold text-[#34C759]">No Audio Stored</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Title, Subtitle, and 3 Elevated Cards */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            <div className="mb-10 text-left">
              <p className="text-xs font-black tracking-widest text-[#522DB8] uppercase mb-3">
                Designed For Confidence
              </p>
              <h2 className="font-[family-name:var(--font-switzer)] text-3xl sm:text-5xl lg:text-[46px] font-extrabold tracking-tight text-[#0B1B3A] leading-[1.12]">
                Where Joyful Reading and Confidence Begin
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#0B1B3A]/75 leading-relaxed font-normal">
                Three gentle pillars that empower children ages 3 to 9 to read aloud with enthusiasm, pride, and total safety.
              </p>
            </div>
            
            {/* 3 Elevated Pillar Cards */}
            <div className="flex flex-col gap-4 sm:gap-5">
              
              {/* Pillar 1: Speech Evaluation */}
              <div className="group p-5 sm:p-6 rounded-[28px] bg-gradient-to-r from-white via-white to-[#FAFBFD] border border-black/[0.07] shadow-[0_4px_25px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_45px_rgba(82,45,184,0.08)] hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-5 sm:gap-6">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#522DB8]/5 flex-shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <img
                    src="/images/icons/microphone-3d.png"
                    alt="Speech Evaluation Icon"
                    className="w-12 h-12 sm:w-16 sm:h-16 object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-[family-name:var(--font-switzer)] text-lg sm:text-xl font-bold text-[#0B1B3A] tracking-tight">
                      Speech Evaluation
                    </h3>
                    <span className="text-[11px] font-bold text-[#522DB8] bg-[#522DB8]/10 px-2.5 py-0.5 rounded-full">
                      Real Time
                    </span>
                  </div>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#0B1B3A]/70 font-normal">
                    Responsive voice recognition listens as your child reads aloud and provides encouraging, gentle feedback.
                  </p>
                </div>
              </div>

              {/* Pillar 2: Adaptive Chapters */}
              <div className="group p-5 sm:p-6 rounded-[28px] bg-gradient-to-r from-white via-white to-[#FAFBFD] border border-black/[0.07] shadow-[0_4px_25px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_45px_rgba(82,45,184,0.08)] hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-5 sm:gap-6">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#FACC15]/10 flex-shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <img
                    src="/images/icons/storybook-3d.png"
                    alt="Adaptive Chapters Icon"
                    className="w-12 h-12 sm:w-16 sm:h-16 object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-[family-name:var(--font-switzer)] text-lg sm:text-xl font-bold text-[#0B1B3A] tracking-tight">
                      Adaptive Chapters
                    </h3>
                    <span className="text-[11px] font-bold text-[#0B1B3A] bg-[#FACC15]/25 px-2.5 py-0.5 rounded-full">
                      Personalized
                    </span>
                  </div>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#0B1B3A]/70 font-normal">
                    Story chapters dynamically adapt to your childs reading pace, interests, and expanding vocabulary.
                  </p>
                </div>
              </div>

              {/* Pillar 3: Parent Protection */}
              <div className="group p-5 sm:p-6 rounded-[28px] bg-gradient-to-r from-white via-white to-[#FAFBFD] border border-black/[0.07] shadow-[0_4px_25px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_45px_rgba(82,45,184,0.08)] hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-5 sm:gap-6">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-emerald-50 flex-shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <img
                    src="/images/icons/shield-3d.png"
                    alt="Parent Protection Icon"
                    className="w-12 h-12 sm:w-16 sm:h-16 object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-[family-name:var(--font-switzer)] text-lg sm:text-xl font-bold text-[#0B1B3A] tracking-tight">
                      Parent Protection
                    </h3>
                    <span className="text-[11px] font-bold text-[#34C759] bg-[#34C759]/10 px-2.5 py-0.5 rounded-full">
                      COPPA Safe
                    </span>
                  </div>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#0B1B3A]/70 font-normal">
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
