"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<"annual" | "monthly">("annual");

  return (
    <section className="w-full bg-white py-20 md:py-28 px-6 md:px-12 text-[#0B1B3A] border-t border-gray-100" id="pricing">
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-black tracking-widest text-[#522DB8] uppercase mb-2">
            Transparent Family Investment
          </p>
          <h2 className="font-[family-name:var(--font-switzer)] text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B1B3A] leading-[1.15]">
            One Simple Membership, Unlimited Learning
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#0B1B3A]/70 leading-relaxed font-normal">
            Zero in app ads, zero recurring mini transactions, and 100% Parent PIN protection for your entire household.
          </p>
          
          {/* Billing Switcher */}
          <div className="mt-8 inline-flex items-center p-1.5 rounded-full bg-gray-100 border border-gray-200">
            <button
              type="button"
              onClick={() => setBillingCycle("monthly")}
              className={`px-6 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                billingCycle === "monthly"
                  ? "bg-[#522DB8] text-white shadow-md"
                  : "text-[#0B1B3A]/70 hover:text-[#0B1B3A]"
              }`}
            >
              Monthly Plan
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle("annual")}
              className={`px-6 py-2 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                billingCycle === "annual"
                  ? "bg-[#522DB8] text-white shadow-md"
                  : "text-[#0B1B3A]/70 hover:text-[#0B1B3A]"
              }`}
            >
              <span>Annual Access</span>
              <span className="bg-[#FACC15] text-[#0B1B3A] text-[10px] font-black px-2 py-0.5 rounded-full">SAVE 40%</span>
            </button>
          </div>
        </div>

        {/* Receipt Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Value Matrix */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="p-8 rounded-[32px] bg-[#FAF8F5] border border-black/[0.06]">
              <h3 className="font-[family-name:var(--font-switzer)] text-2xl font-extrabold text-[#0B1B3A] tracking-tight mb-4">
                What Every Family Receives
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-[#34C759]/20 text-[#34C759] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0B1B3A] text-base">All 10 Core Skill Mini Games</h4>
                    <p className="text-sm text-[#0B1B3A]/70 leading-relaxed">Full access to Growing Reader, Flashcards, Morphology, Clock Literacy, Math Facts, and Fractions.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-[#34C759]/20 text-[#34C759] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0B1B3A] text-base">Unlimited Child Profiles</h4>
                    <p className="text-sm text-[#0B1B3A]/70 leading-relaxed">Add and track every sibling ages 3 to 9 with distinct reading levels and personalized pacing.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-[#34C759]/20 text-[#34C759] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0B1B3A] text-base">Zero Audio Recordings Stored</h4>
                    <p className="text-sm text-[#0B1B3A]/70 leading-relaxed">All voice evaluation is processed instantly and locally on your device for absolute COPPA safety.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-[#34C759]/20 text-[#34C759] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0B1B3A] text-base">100% Parent PIN Shield</h4>
                    <p className="text-sm text-[#0B1B3A]/70 leading-relaxed">Children stay locked safely inside the educational library with zero external links or advertisements.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-[24px] bg-[#522DB8]/5 border border-[#522DB8]/15 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#522DB8] text-white flex items-center justify-center flex-shrink-0 font-bold text-lg">
                14
              </div>
              <div>
                <h4 className="font-bold text-[#0B1B3A] text-sm sm:text-base">14 Day Free Family Trial</h4>
                <p className="text-xs sm:text-sm text-[#0B1B3A]/70">Explore every chapter and skill with zero risk. Cancel anytime with a single click in your parent settings.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Tactile Itemized Mint Receipt */}
          <div className="lg:col-span-5">
            <div className="relative w-full rounded-[32px] bg-white border-2 border-black/[0.08] p-8 shadow-[0_25px_60px_rgba(11,27,58,0.08)]">
              <div className="flex items-center justify-between pb-6 border-b border-dashed border-gray-200">
                <div className="flex items-center gap-2.5">
                  <img src="/logo.png" alt="Onesimos" className="h-7 w-auto object-contain" />
                  <span className="font-[family-name:var(--font-achiko)] text-xl font-bold tracking-tight text-[#0B1B3A]">
                    Onesimos
                  </span>
                </div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400">
                  OFFICIAL PASS
                </span>
              </div>

              <div className="py-6 space-y-3.5 font-mono text-xs text-[#0B1B3A]">
                <div className="flex justify-between">
                  <span className="text-gray-500">Growing Reader Engine</span>
                  <span className="font-bold text-[#34C759]">INCLUDED</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Speech Flashcards Deck</span>
                  <span className="font-bold text-[#34C759]">INCLUDED</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Morphology Mash</span>
                  <span className="font-bold text-[#34C759]">INCLUDED</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Everyday Sound Lab</span>
                  <span className="font-bold text-[#34C759]">INCLUDED</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Vocab Sleuth Mysteries</span>
                  <span className="font-bold text-[#34C759]">INCLUDED</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Rapid Math Facts</span>
                  <span className="font-bold text-[#34C759]">INCLUDED</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Clock Literacy Suite</span>
                  <span className="font-bold text-[#34C759]">INCLUDED</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Interactive Fractions</span>
                  <span className="font-bold text-[#34C759]">INCLUDED</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Reading Circles</span>
                  <span className="font-bold text-[#34C759]">INCLUDED</span>
                </div>
              </div>

              <div className="pt-6 border-t border-dashed border-gray-200">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="font-bold text-gray-600">
                    {billingCycle === "annual" ? "Annual Membership" : "Monthly Membership"}
                  </span>
                  <div className="text-right">
                    <span className="text-3xl font-extrabold text-[#0B1B3A] font-[family-name:var(--font-switzer)]">
                      {billingCycle === "annual" ? "$7.99" : "$12.99"}
                    </span>
                    <span className="text-xs text-gray-500 font-medium"> / month</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mb-6">
                  {billingCycle === "annual"
                    ? "Billed annually ($95.88/yr). Complete family coverage."
                    : "Billed monthly. Cancel anytime with no penalty."}
                </p>

                <Link
                  href="/signup"
                  className="w-full flex items-center justify-center rounded-full bg-[#FACC15] hover:bg-[#522DB8] hover:text-white py-4 text-base font-extrabold text-[#0B1B3A] transition-all shadow-lg active:scale-95 text-center"
                >
                  Start 14-Day Free Trial
                </Link>

                <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-gray-500">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                  <span>COPPA Safe. Verified Parent Consent Required.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
