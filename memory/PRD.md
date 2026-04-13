# Air Force MATTERSSS Benefits Resource Hub - PRD

## Overview
A comprehensive benefits resource hub website for Air Force recruiter SrA Efrain Cruz to use during events, briefings, school visits, and follow-up conversations.

## Original Problem Statement
Build a website based on the provided HTML containing all Air Force MATTERSSS benefits categories with official resource links.

## User Personas
- **Primary**: Air Force Recruiter (SrA Efrain Cruz) - Uses the site to explain benefits to prospects
- **Secondary**: Potential recruits, students, parents - Browse and learn about Air Force benefits

## Core Requirements
1. ✅ Keep all benefits, links, and categories from original HTML
2. ✅ Add Air Force planes pictures (hero section with fighter jet background)
3. ✅ Add calculator for base pay based on rank
4. ✅ Replace bottom images with helpful videos (Basic Training videos)

## What's Been Implemented (Jan 2026)

### Frontend (React)
- **Hero Section**: Fighter jet background image with overlay, recruiter contact card
- **Sticky Navigation**: 9 MATTERSSS category chips + Calculator button with smooth scrolling
- **9 Benefit Sections**: 
  - Money, Advancement, Travel, Training, Education, Recreation, Satisfaction, Security, Support
  - Each with accordion items containing bullets and official resource links
- **Pay Calculator**: 
  - Rank dropdown (E-1 to E-9 enlisted, O-1 to O-10 officers)
  - Years of service dropdown
  - Real-time monthly and annual pay display
- **Videos Section**: 4 embedded YouTube videos from official USAF Gateway Wing channel
  - BMT Graduation Ceremony
  - Airman's Run
  - Airman's Coin Ceremony
  - BMT Graduation Parade
- **Footer**: Attribution and contact link

### Backend (FastAPI)
- `/api/ranks` - Returns all enlisted and officer ranks with titles
- `/api/calculate-pay` - Calculates base pay using 2024 military pay tables
- Full 2024 pay chart data for E-1 to E-9 and O-1 to O-10

## Tech Stack
- Frontend: React 19, Tailwind CSS, Lucide React icons
- Backend: FastAPI, Python
- Database: MongoDB (for status checks)
- Fonts: Outfit (headings), IBM Plex Sans (body), JetBrains Mono (calculator numbers)

## Prioritized Backlog

### P0 (Critical) - DONE
- [x] All 9 MATTERSSS sections with benefits
- [x] Pay calculator functionality
- [x] Recruiter contact information

### P1 (High) - DONE
- [x] Sticky navigation with smooth scrolling
- [x] Videos section with BMT content
- [x] Official resource links

### P2 (Medium) - Future
- [ ] Search/filter functionality for benefits
- [ ] Print-friendly version
- [ ] Contact form for inquiries

### P3 (Nice to have) - Future
- [ ] Dark mode toggle
- [ ] PDF export of benefits summary
- [ ] Compare benefits calculator (vs civilian jobs)

## Next Tasks
1. Add search/filter for benefits
2. Create print-friendly stylesheet
3. Add analytics tracking for link clicks
