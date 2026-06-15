# Implementation Plan - Ain Tebournouk Heritage & Tourism Website

Ain Tebournouk (عين طبرنق) is a historic village in Tunisia with rich Roman, Byzantine, and Islamic heritage. This project aims to create a comprehensive digital presence for the village, highlighting its history, public facilities, archaeological sites, and natural beauty (Al-Masri Dam).

## Scope Summary
- **Target Audience**: Tourists, researchers, and local residents.
- **Key Features**:
    - Interactive Hero section with the village's identity.
    - Historical timeline/section (Carthaginian to Islamic eras).
    - Public Facilities Status (Transparency/Community focus).
    - Archaeology Showcase (Roman Forum, Capitol, Byzantine Fortress).
    - Natural Attractions (Al-Masri Dam, Mountainous landscapes).
    - Multi-language support (Primary: Arabic, as requested).
- **Non-Goals**: Real-time government reporting system, booking engine, or interactive community forum.

## Assumptions & Open Questions
- **Images**: Since no specific images were provided, high-quality placeholders or relevant Unsplash images representing Tunisian landscapes and Roman ruins will be used.
- **Language**: The website will be primarily in Arabic to match the user request, but structured to support RTL (Right-to-Left) layouts.
- **Persistence**: No database required; all content is static based on the provided text.

## Affected Areas
- **Frontend**: New layout, components for heritage sites, facilities list, and a responsive navigation.
- **Assets**: Themed icons for facilities (Health, Post, School, etc.).
- **Styling**: Tailwind CSS with RTL support.

## Phases

### Phase 1: Foundation & Layout
- Set up the main application structure with a focus on RTL layout.
- Create a Navigation bar and Footer.
- Implement a Hero section with the "Forgotten Village" theme.
- **Owner**: `frontend_engineer`

### Phase 2: Historical & Cultural Content
- Build the "History and Civilization" section.
- Create cards or a grid for archaeological sites (Roman Forum, Capitol, etc.).
- Highlight the unique water engineering heritage (aqueducts/dams).
- **Owner**: `frontend_engineer`

### Phase 3: Facilities & Community Section
- Implement the "Public Facilities" section based on the user's detailed list.
- Use visual indicators for status (e.g., Closed, Operational, Maintenance needed).
- Add the "Social Hub" section (Rural Youth Club, Municipal District).
- **Owner**: `frontend_engineer`

### Phase 4: Nature & Tourism
- Create a dedicated section for Al-Masri Dam and mountain tourism.
- Include a "Call to Action" or "Visit Us" section as requested by the locals.
- Final Polish: Typography (Arabic fonts), animations, and responsive checks.
- **Owner**: `quick_fix_engineer`

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build the core layout, RTL structure, and primary content sections.
2. quick_fix_engineer — Refine typography, add animations, and perform final responsive adjustments.

**Per-agent instructions:**

### 1. frontend_engineer
- **Phases:** 1, 2, 3
- **Scope:** Create a high-quality, professional landing page for Ain Tebournouk.
- **Files:** `src/App.tsx`, `src/components/`, `src/index.css`.
- **Depends on:** none
- **Acceptance criteria:** 
    - Full RTL support.
    - Responsive design for mobile/desktop.
    - Sections for History, Archaeology, Facilities, and Nature are clearly defined.
    - Use provided Arabic text accurately.

### 2. quick_fix_engineer
- **Phases:** 4
- **Scope:** Enhance visual polish, fix any RTL alignment issues, and ensure the "Visit Us" section is prominent.
- **Files:** `src/App.tsx`, `src/index.css`.
- **Depends on:** frontend_engineer
- **Acceptance criteria:**
    - Elegant Arabic typography (e.g., Cairo or Tajawal via Google Fonts).
    - Smooth scrolling and entrance animations.
    - No text overflows on mobile.

**Do not dispatch:** supabase_engineer (No database required).
