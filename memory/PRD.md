# Air Force MATTERSSS Benefits Resource Hub - PRD

## Overview
Colorful Air Force benefits resource hub for recruiter SrA Efrain Cruz.

## What's Been Implemented (Jan 2026)

### Features
- **9 MATTERSSS Categories** with colorful gradients and expandable accordions
- **Pay Calculator**: E-1 to E-9, O-1 to O-10 with 2024 pay tables
- **Search/Filter**: Real-time search across all categories
- **Dark Mode Toggle**: localStorage persistence, transforms entire site
- **Aircraft Imagery**: B-2 Spirit, A-10 Thunderbolt II, F-22 Raptor
- **Videos (6)**: 4 JodywithaWhy + 2 official BMT
- **Recruiter Contact**: SrA Efrain Cruz

### Code Quality Refactor (Iteration 6)
- **Fixed hook dependencies**: use-toast.js (removed stale `state` dep), PayCalculator useEffects
- **Stable list keys**: Added unique `id` to every benefit item, used `bullet` text and `link.url` as keys
- **Component extraction**: HeroSection, AircraftStrip, VideosSection, SiteFooter
- **Custom hooks**: useDarkMode, useActiveSection, useBenefitSearch
- **useCallback**: scrollTo, toggleItem
- **useMemo**: Search results computed via useMemo instead of useEffect

## Tech Stack
- Frontend: React 19, Tailwind CSS, Lucide React
- Backend: FastAPI, Python, MongoDB

## Backlog
- [ ] QR code generator for section deep links
- [ ] Compare benefits vs civilian jobs calculator
