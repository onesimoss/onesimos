"use client";

import React from "react";

export default function CurriculumSection() {
  return (
    <section className="w-full bg-[#FAF8F5] py-20 md:py-28 px-6 md:px-12 text-[#0B1B3A] border-t border-black/[0.04]" id="curriculum">
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-black tracking-widest text-[#522DB8] uppercase mb-2">
            Comprehensive Early Foundation
          </p>
          <h2 className="font-[family-name:var(--font-switzer)] text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B1B3A] leading-[1.15]">
            Essential Skills Every Child Explores
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#0B1B3A]/70 leading-relaxed font-normal">
            Carefully crafted pedagogical mini-games and interactive readers that empower learners ages 3 to 9 to master literacy, numeracy, and logic.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: Growing Reader */}
          <div className="p-8 rounded-[32px] bg-white border border-black/[0.06] shadow-[0_10px_30px_rgba(11,27,58,0.04)] hover:shadow-[0_20px_45px_rgba(82,45,184,0.08)] transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#522DB8]/10 text-[#522DB8] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
              </div>
              <h3 className="font-[family-name:var(--font-switzer)] text-xl font-bold text-[#0B1B3A] tracking-tight">
                Growing Reader
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#0B1B3A]/75 font-normal">
                Real time forced alignment highlights words instantly as children speak, strengthening phoneme to text connection.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-black/[0.05] flex items-center justify-between text-xs font-semibold text-[#522DB8]">
              <span>Continuous Word Sync</span>
              <span className="inline-block w-2 h-2 rounded-full bg-[#34C759]"></span>
            </div>
          </div>

          {/* Card 2: Speech Flashcards */}
          <div className="p-8 rounded-[32px] bg-white border border-black/[0.06] shadow-[0_10px_30px_rgba(11,27,58,0.04)] hover:shadow-[0_20px_45px_rgba(82,45,184,0.08)] transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#FACC15]/20 text-[#0B1B3A] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M8 12h8" />
                  <path d="M12 8v8" />
                </svg>
              </div>
              <h3 className="font-[family-name:var(--font-switzer)] text-xl font-bold text-[#0B1B3A] tracking-tight">
                Speech Flashcards
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#0B1B3A]/75 font-normal">
                Intelligent sliding gap decks present challenging words at precise intervals, reinforcing long-term memory.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-black/[0.05] flex items-center justify-between text-xs font-semibold text-[#522DB8]">
              <span>Sliding Deck Intervals</span>
              <span className="inline-block w-2 h-2 rounded-full bg-[#34C759]"></span>
            </div>
          </div>

          {/* Card 3: Morphology Mash */}
          <div className="p-8 rounded-[32px] bg-white border border-black/[0.06] shadow-[0_10px_30px_rgba(11,27,58,0.04)] hover:shadow-[0_20px_45px_rgba(82,45,184,0.08)] transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 7V4h16v3" />
                  <path d="M9 20h6" />
                  <path d="M12 4v16" />
                </svg>
              </div>
              <h3 className="font-[family-name:var(--font-switzer)] text-xl font-bold text-[#0B1B3A] tracking-tight">
                Morphology Mash
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#0B1B3A]/75 font-normal">
                Interactive word construction connecting prefixes, root stems, and suffixes to unlock compound definitions.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-black/[0.05] flex items-center justify-between text-xs font-semibold text-[#522DB8]">
              <span>Prefix, Root, Suffix</span>
              <span className="inline-block w-2 h-2 rounded-full bg-[#34C759]"></span>
            </div>
          </div>

          {/* Card 4: Everyday Sound Lab */}
          <div className="p-8 rounded-[32px] bg-white border border-black/[0.06] shadow-[0_10px_30px_rgba(11,27,58,0.04)] hover:shadow-[0_20px_45px_rgba(82,45,184,0.08)] transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-sky-100 text-sky-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                </svg>
              </div>
              <h3 className="font-[family-name:var(--font-switzer)] text-xl font-bold text-[#0B1B3A] tracking-tight">
                Everyday Sound Lab
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#0B1B3A]/75 font-normal">
                Phonemic awareness through real world environmental sounds, instruments, and clear pronunciation guides.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-black/[0.05] flex items-center justify-between text-xs font-semibold text-[#522DB8]">
              <span>Phonemic Audio Pairs</span>
              <span className="inline-block w-2 h-2 rounded-full bg-[#34C759]"></span>
            </div>
          </div>

          {/* Card 5: Vocab Sleuth */}
          <div className="p-8 rounded-[32px] bg-white border border-black/[0.06] shadow-[0_10px_30px_rgba(11,27,58,0.04)] hover:shadow-[0_20px_45px_rgba(82,45,184,0.08)] transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </div>
              <h3 className="font-[family-name:var(--font-switzer)] text-xl font-bold text-[#0B1B3A] tracking-tight">
                Vocab Sleuth
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#0B1B3A]/75 font-normal">
                Contextual detective riddles where young sleuths discover the meaning of unfamiliar words through story clues.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-black/[0.05] flex items-center justify-between text-xs font-semibold text-[#522DB8]">
              <span>Context Clue Engine</span>
              <span className="inline-block w-2 h-2 rounded-full bg-[#34C759]"></span>
            </div>
          </div>

          {/* Card 6: Rapid Math Facts */}
          <div className="p-8 rounded-[32px] bg-white border border-black/[0.06] shadow-[0_10px_30px_rgba(11,27,58,0.04)] hover:shadow-[0_20px_45px_rgba(82,45,184,0.08)] transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-violet-100 text-violet-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="19" y1="5" x2="5" y2="19" />
                  <circle cx="6.5" cy="6.5" r="2.5" />
                  <circle cx="17.5" cy="17.5" r="2.5" />
                </svg>
              </div>
              <h3 className="font-[family-name:var(--font-switzer)] text-xl font-bold text-[#0B1B3A] tracking-tight">
                Rapid Math Facts
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#0B1B3A]/75 font-normal">
                Visual counters, number bonds, and timed arithmetic sprints that build strong mental math agility.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-black/[0.05] flex items-center justify-between text-xs font-semibold text-[#522DB8]">
              <span>Visual Number Bonds</span>
              <span className="inline-block w-2 h-2 rounded-full bg-[#34C759]"></span>
            </div>
          </div>

          {/* Card 7: Clock Literacy */}
          <div className="p-8 rounded-[32px] bg-white border border-black/[0.06] shadow-[0_10px_30px_rgba(11,27,58,0.04)] hover:shadow-[0_20px_45px_rgba(82,45,184,0.08)] transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-orange-100 text-orange-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <h3 className="font-[family-name:var(--font-switzer)] text-xl font-bold text-[#0B1B3A] tracking-tight">
                Clock Literacy
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#0B1B3A]/75 font-normal">
                Continuous proportional analog hands and digital conversions teaching hours, half hours, and minute accuracy.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-black/[0.05] flex items-center justify-between text-xs font-semibold text-[#522DB8]">
              <span>Proportional Hands</span>
              <span className="inline-block w-2 h-2 rounded-full bg-[#34C759]"></span>
            </div>
          </div>

          {/* Card 8: Interactive Fraction Fun */}
          <div className="p-8 rounded-[32px] bg-white border border-black/[0.06] shadow-[0_10px_30px_rgba(11,27,58,0.04)] hover:shadow-[0_20px_45px_rgba(82,45,184,0.08)] transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-pink-100 text-pink-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a10 10 0 0 1 10 10H12z" />
                </svg>
              </div>
              <h3 className="font-[family-name:var(--font-switzer)] text-xl font-bold text-[#0B1B3A] tracking-tight">
                Interactive Fraction Fun
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#0B1B3A]/75 font-normal">
                Visual pizza and pie slicing with ray cleared segments teaching halves, quarters, and proportional parts.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-black/[0.05] flex items-center justify-between text-xs font-semibold text-[#522DB8]">
              <span>Ray Cleared Slices</span>
              <span className="inline-block w-2 h-2 rounded-full bg-[#34C759]"></span>
            </div>
          </div>

          {/* Card 9: Synchronous Reading Circles */}
          <div className="p-8 rounded-[32px] bg-white border border-black/[0.06] shadow-[0_10px_30px_rgba(11,27,58,0.04)] hover:shadow-[0_20px_45px_rgba(82,45,184,0.08)] transition-all duration-300 flex flex-col justify-between group md:col-span-2 lg:col-span-1">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h3 className="font-[family-name:var(--font-switzer)] text-xl font-bold text-[#0B1B3A] tracking-tight">
                Reading Circles
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#0B1B3A]/75 font-normal">
                Family and sibling turn-taking story circles encouraging collaborative reading, listening, and shared joy.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-black/[0.05] flex items-center justify-between text-xs font-semibold text-[#522DB8]">
              <span>Shared Turn Taking</span>
              <span className="inline-block w-2 h-2 rounded-full bg-[#34C759]"></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
