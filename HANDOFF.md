# ONESIMOS PLATFORM: MASTER SESSION HANDOFF & ARCHITECTURAL SPECIFICATION

**Product:** Onesimos Early Childhood Learning Platform (https://onesimos.app)  
**Company:** Example Mirror Ltd  
**Target Demographic:** Children strictly **ages 3 to 9**, Parents, Daycares, and Early Childhood Educators  
**Architecture:** Next.js 15 (App Router), TypeScript, Tailwind CSS, Supabase Auth/Database, Paystack Payments  
**Last Verified Build:** Next.js Production Build (Exit Code 0, Zero TypeScript Errors)

---

## 1. INTAKE DIRECTIVE FOR INCOMING SESSIONS (MANDATORY)

Incoming sessions must adopt the Principal Full-Stack Engineer and Tactile Design Lead role:

1. **Inspect Before Acting**: Always run read commands (Get-Content, Get-ChildItem) to verify component props and directory structures before editing.
2. **Safe PowerShell Scripting**: Strictly emit Windows PowerShell syntax. To write files, use clean here-strings. Never execute complex, escaped inline node scripts.
3. **Pre-Commit Verification**: Always run `npm.cmd run build` to confirm zero errors before finishing any task.

---

## 2. STRICT HOUSE RULES & BRAND GUARDRAILS

- **Target Age Copy**: Strictly **"ages 3 to 9"** or **"3 to 9"** across all copy, meta tags, and component text. Never use "ages 3 to 12" or "3-12".
- **Banned AI Terminology**: NEVER use "AI-powered", "artificial intelligence", "AI-driven", "leveraging AI", or "Speech AI". Use natural pedagogical terms: **"Speech Evaluation"**, **"Voice Recognition"**, or **"Adaptive Chapters"**.
- **Punctuation Rules**: Absolute **ZERO em dashes, en dashes, or arrow symbols**. Use commas, periods, or colons.
- **Dependency Shield**: Zero runtime dependency bloat (framer-motion, lucide-react, clsx, tailwind-merge). Use pure inline SVGs, CSS keyframe animations, and native Tailwind CSS utilities.
- **Safety Standard**: 100% COPPA-compliant messaging, parent PIN protection, local voice processing with zero child audio stored.

---

## 3. WHAT HAS BEEN ACHIEVED SO FAR

### A. Landing Page Architecture (app/page.tsx)
1. **Hero Section**:
   - Fixed frosted glass navigation header with responsive mobile modal menu and welcome video preview.
   - Dynamic rotating headline phrases with timed opacity fade transitions.
   - Animated SVG butterflies running across custom CSS keyframe paths.
   - Floating COPPA Child Safety circular seal with spinning SVG text path and interactive modal dialog.
   - Eager-loaded desktop and mobile background imagery (hero-bg-desktop.jpg, hero-bg-mobile.jpg) with responsive character placement.
2. **Features Section (components/landing/FeaturesSection.tsx)**:
   - Expansive 7-column layout showcasing the transparent 3D mother-and-child reading artwork.
   - Visual anchored flush to the bottom base of the section (items-end pb-0) so the waistline rests naturally on the canvas.
   - Ambient radial glow backdrop (#522DB8 and #FACC15) behind the illustration.
   - Dual floating tactile micro-pills: Speech Feedback (Continuous Sync) and 100% Private (No Audio Stored).
   - Three seamless, frosted pillar cards: Speech Evaluation, Adaptive Chapters, and Parent Protection.
3. **Curriculum Bento Section (components/landing/CurriculumSection.tsx)**:
   - 9-card interactive bento grid covering foundational early learning skills.
   - Live interactive state on the Vocab Sleuth card with dynamic hash scoring.
4. **Pricing Section (components/landing/PricingSection.tsx)**:
   - Monthly and annual billing switcher with 40% savings badge.
   - Itemized physical mint receipt design with barcode, perforated edge styling, and parent guarantee.
5. **Footer Component (components/Footer.tsx)**:
   - Age targets updated to 3 to 9, verified Tailwind classes, copyright, yellow #FACC15 hover states.

### B. Core Pedagogical Engine (components/skills/skillsEngine.ts)
- Implemented client-side educational algorithms (inspired by teacher.dev patterns):
  - **Forced Alignment Synchronization**: Word-level confidence score tracking and sliding time window synchronization.
  - **Spaced Repetition Systems (SRS)**: Leitner deck shuffle algorithm with MIN_GAP = 3 to prevent card repetition clustering.
  - **Morphology & Phonics Timers**: Millisecond feedback intervals (CORRECT_MS = 1600, BOUNCE_MS = 700).
  - **Mathematical SVG Geometry**: Dynamic ray casting, fractional polygon slicing without overlapping cut lines, and clock-hand trigonometry.

---

## 4. WHAT NEEDS TO BE BUILT NEXT (IN-APP CHILD INTERFACE)

The landing page previews and pedagogical algorithms are complete. The next development phase is building the **interactive child learning routes**:

1. **Child Play Screens**:
   - `/app/kid/[childId]/clocks`: Interactive clock manipulation game utilizing skillsEngine.ts hour/minute hand geometry.
   - `/app/kid/[childId]/fractions`: Sliceable pizza fraction game utilizing clearOfCuts polygon geometry.
   - `/app/kid/[childId]/vocab-sleuth`: 64-bit cyrb53 word detective game.
   - `/app/kid/[childId]/sight-words`: Spaced repetition flashcard deck reader with MIN_GAP = 3.
2. **Audio & Voice Recognition Hookups**:
   - Connecting Web Speech API / `/api/transcribe` to in-game reading evaluations.
   - Sound synthesis and audio feedback triggers for correct/bounce states.
3. **Progress & Star Tracking**:
   - Persisting completed module stars to Supabase child profiles with offline localStorage fallback.

---

## 5. COREL DRAW DESIGN CANVAS DIMENSIONS

For creating custom background artwork in CorelDraw:

### A. Desktop Section Canvas
- **Inches (300 DPI)**: **6.40 in x 2.67 in** (High-res export)
- **Inches (72 DPI)**: **26.67 in x 11.11 in** (Screen scale)
- **Pixels**: **1920 px x 800 px**
- **Aspect Ratio**: 12 : 5 (2.4 : 1)

### B. Mobile Section Canvas
- **Inches (300 DPI)**: **2.50 in x 3.20 in** (High-res export)
- **Inches (72 DPI)**: **10.42 in x 13.33 in** (Screen scale)
- **Pixels (Retina @2x)**: **750 px x 960 px**
- **Pixels (Retina @3x)**: **1080 px x 1380 px**
- **Aspect Ratio**: 25 : 32 (~0.78 : 1)

### C. CorelDraw Export Guidelines
1. **Color Mode**: RGB (sRGB profile). Never CMYK.
2. **Format**: PNG with 24-bit Alpha Transparency enabled.
3. **Bottom Bleed**: Keep illustration flush with the absolute bottom edge of the canvas (0 margin at base).

---

## 6. PROJECT REPOSITORY MAPONSIMOS/
+-- app/
¦ +-- page.tsx # Landing page wiring
¦ +-- layout.tsx # Root layout, fonts, PWA manifest
¦ +-- kid/ # Child play routes
¦ ¦ +-- [childId]/read/ # Storybook reader
¦ ¦ +-- [childId]/phonics/ # Phonics lab
¦ ¦ +-- [childId]/spell/ # Spelling lab
¦ ¦ +-- [childId]/summary/ # Star completion screen
¦ +-- parent/ # Parent dashboard & billing
+-- components/
¦ +-- Footer.tsx # Unified platform footer
¦ +-- landing/
¦ ¦ +-- FeaturesSection.tsx # Expansive 3D visual & pillar cards
¦ ¦ +-- CurriculumSection.tsx # 9-card interactive Bento grid
¦ ¦ +-- PricingSection.tsx # Switcher & Mint receipt
¦ +-- skills/
¦ +-- skillsEngine.ts # Complete pedagogical logic engine
+-- public/
¦ +-- images/
¦ ¦ +-- mom-child-reading.png # Transparent 3D mother & child
¦ ¦ +-- icons/ # 3D pillar icons
¦ +-- manifest.json # PWA configuration
+-- HANDOFF.md # This master specification file
+-- ALD.md # Access, Logs & Data isolation spec
