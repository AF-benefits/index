# Air Force MATTERSSS Benefits Resource Hub - PRD

## Overview
A comprehensive, colorful Thunderbirds-themed benefits resource hub for Air Force recruiter SrA Efrain Cruz.

## Original Problem Statement
Build a website based on the provided HTML containing all Air Force MATTERSSS benefits categories with official resource links. User requested Air Force plane imagery, a base pay calculator, colorful Thunderbirds theme (not white), diverse Air Force videos, search/filter, and print-friendly handouts.

## User Personas
- **Primary**: Air Force Recruiter (SrA Efrain Cruz) - Uses during events, briefings, school visits
- **Secondary**: Potential recruits, students, parents - Browse and learn about benefits

## What's Been Implemented (Jan 2026)

### Iteration 1 - Base Build
- All 9 MATTERSSS categories with accordion sections
- Pay calculator with 2024 military pay tables (E-1 to E-9, O-1 to O-10)
- Fighter jet hero image, sticky navigation

### Iteration 2 - Videos
- Replaced aircraft gallery with embedded YouTube videos from official USAF channels

### Iteration 3 - Thunderbirds Colorful Theme
- Thunderbirds F-16 formation hero + photo strip
- Unique colorful gradient per section (red, indigo, sky, rose, fuchsia, teal, amber, cyan, emerald)
- Red-white-blue patriotic stripes, gradient pill buttons, star bullet points
- 6 diverse videos: Benefits, Careers, Thunderbirds, BMT, Life in AF, Thunderbirds Show

### Iteration 4 - Search/Filter + Print Handout
- **Search bar**: Real-time filtering across all categories/items by title, subtitle, content, bullets, and link text
- **Result count**: Shows matching benefits count and category count
- **Clear button**: X button to reset search
- **No results state**: Helpful empty state with search suggestions
- **Print Handout button**: Triggers `window.print()` with comprehensive print CSS
- **Print CSS**: Hides nav/search/videos/iframes, opens all accordions, clean layout, proper page breaks, blue accent theming

## Tech Stack
- Frontend: React 19, Tailwind CSS, Lucide React icons
- Backend: FastAPI, Python
- Database: MongoDB
- Fonts: Outfit, IBM Plex Sans, JetBrains Mono

## Prioritized Backlog
### P3 (Nice to have)
- [ ] QR code generator for section deep links
- [ ] Dark mode toggle
- [ ] PDF export of benefits summary
- [ ] Compare benefits calculator (vs civilian jobs)
