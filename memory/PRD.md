# Air Force MATTERSSS Benefits Resource Hub - PRD

## Overview
A comprehensive, colorful Thunderbirds-themed benefits resource hub for Air Force recruiter SrA Efrain Cruz.

## Original Problem Statement
Build a website based on the provided HTML containing all Air Force MATTERSSS benefits categories with official resource links. User requested Air Force plane imagery, a base pay calculator, colorful Thunderbirds theme (not white), and diverse Air Force videos.

## User Personas
- **Primary**: Air Force Recruiter (SrA Efrain Cruz) - Uses during events, briefings, school visits
- **Secondary**: Potential recruits, students, parents - Browse and learn about benefits

## Core Requirements
1. All benefits, links, and categories from original HTML
2. Air Force planes/Thunderbirds pictures
3. Base pay calculator based on rank
4. Colorful, fun backgrounds with Thunderbirds theme
5. Diverse Air Force videos (not just BMT)

## What's Been Implemented (Jan 2026)

### Iteration 1 - Base Build
- All 9 MATTERSSS categories with accordion sections
- Pay calculator with 2024 military pay tables (E-1 to E-9, O-1 to O-10)
- Fighter jet hero image, sticky navigation

### Iteration 2 - Videos
- Replaced aircraft gallery with embedded YouTube videos from official USAF channels

### Iteration 3 - Thunderbirds Colorful Theme
- **Hero**: Thunderbirds F-16 formation background with red-white-blue stripe
- **Photo Strip**: 3 Thunderbirds images below hero
- **Sections**: Each category has unique colorful gradient backgrounds (red, indigo, sky, rose, fuchsia, teal, amber, cyan, emerald)
- **Nav**: Active chips use matching gradient colors per category
- **Accordions**: Colorful chevron buttons, gradient pill resource links, star bullet points
- **Calculator**: Dark section with red/blue accent cards
- **Videos**: 6 diverse videos - Benefits Overview, Real Careers, Thunderbirds Air Show, BMT Graduation, Life in the AF, Thunderbirds Low Show
- **Footer**: Red-white-blue patriotic stripe
- **Fonts**: Outfit (headings), IBM Plex Sans (body), JetBrains Mono (calculator)

## Tech Stack
- Frontend: React 19, Tailwind CSS, Lucide React icons
- Backend: FastAPI, Python
- Database: MongoDB

## Prioritized Backlog
### P2 (Medium)
- [ ] Search/filter functionality for benefits
- [ ] Print-friendly version for handouts
- [ ] Contact form for recruiter

### P3 (Nice to have)
- [ ] Dark mode toggle
- [ ] PDF export of benefits summary
- [ ] Compare benefits calculator (vs civilian jobs)
