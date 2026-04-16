import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import "@/App.css";
import axios from "axios";
import {
  DollarSign, TrendingUp, Plane, Globe,
  GraduationCap, Dumbbell, Heart, Shield, Users, Calculator,
  Mail, ExternalLink, Medal, ChevronDown, Play, Star,
  Search, X, Moon, Sun, Languages, QrCode, BarChart3, Copy, Check
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { ui, categoryTranslations, itemTranslations, videoTranslations } from "@/translations";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const IMG_B2 = "https://images.unsplash.com/photo-1511114130783-0662d162e457?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzOTB8MHwxfHNlYXJjaHwxfHxCLTIlMjBTcGlyaXQlMjBzdGVhbHRoJTIwYm9tYmVyJTIwZmx5aW5nfGVufDB8fHx8MTc3NjM0NDY2Mnww&ixlib=rb-4.1.0&q=85";
const IMG_A10 = "https://images.unsplash.com/photo-1748529860555-cdaead1b82af?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHwzfHxBLTEwJTIwVGh1bmRlcmJvbHQlMjBXYXJ0aG9nJTIwbWlsaXRhcnklMjBhaXJjcmFmdHxlbnwwfHx8fDE3NzYzNDQ2NjJ8MA&ixlib=rb-4.1.0&q=85";
const IMG_F22 = "https://images.unsplash.com/photo-1691413067263-3f237f13ddcd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTF8MHwxfHNlYXJjaHwyfHxGLTIyJTIwUmFwdG9yJTIwZmlnaHRlciUyMGpldHxlbnwwfHx8fDE3NzYzNDQ2NjJ8MA&ixlib=rb-4.1.0&q=85";

const sectionStyles = [
  { bg: 'bg-gradient-to-br from-red-50 via-white to-blue-50', accent: 'from-red-500 to-red-600' },
  { bg: 'bg-gradient-to-br from-indigo-50 via-white to-purple-50', accent: 'from-indigo-500 to-violet-600' },
  { bg: 'bg-gradient-to-br from-sky-50 via-white to-cyan-50', accent: 'from-sky-500 to-blue-600' },
  { bg: 'bg-gradient-to-br from-rose-50 via-white to-pink-50', accent: 'from-rose-500 to-pink-600' },
  { bg: 'bg-gradient-to-br from-fuchsia-50 via-white to-violet-50', accent: 'from-fuchsia-500 to-purple-600' },
  { bg: 'bg-gradient-to-br from-teal-50 via-white to-emerald-50', accent: 'from-teal-500 to-emerald-600' },
  { bg: 'bg-gradient-to-br from-amber-50 via-white to-orange-50', accent: 'from-amber-500 to-orange-600' },
  { bg: 'bg-gradient-to-br from-cyan-50 via-white to-blue-50', accent: 'from-cyan-500 to-blue-600' },
  { bg: 'bg-gradient-to-br from-emerald-50 via-white to-lime-50', accent: 'from-emerald-500 to-green-600' },
];

const sectionStylesDark = [
  { bg: 'bg-gradient-to-br from-red-950/40 via-slate-900 to-blue-950/40', accent: 'from-red-500 to-red-600' },
  { bg: 'bg-gradient-to-br from-indigo-950/40 via-slate-900 to-purple-950/40', accent: 'from-indigo-500 to-violet-600' },
  { bg: 'bg-gradient-to-br from-sky-950/40 via-slate-900 to-cyan-950/40', accent: 'from-sky-500 to-blue-600' },
  { bg: 'bg-gradient-to-br from-rose-950/40 via-slate-900 to-pink-950/40', accent: 'from-rose-500 to-pink-600' },
  { bg: 'bg-gradient-to-br from-fuchsia-950/40 via-slate-900 to-violet-950/40', accent: 'from-fuchsia-500 to-purple-600' },
  { bg: 'bg-gradient-to-br from-teal-950/40 via-slate-900 to-emerald-950/40', accent: 'from-teal-500 to-emerald-600' },
  { bg: 'bg-gradient-to-br from-amber-950/40 via-slate-900 to-orange-950/40', accent: 'from-amber-500 to-orange-600' },
  { bg: 'bg-gradient-to-br from-cyan-950/40 via-slate-900 to-blue-950/40', accent: 'from-cyan-500 to-blue-600' },
  { bg: 'bg-gradient-to-br from-emerald-950/40 via-slate-900 to-lime-950/40', accent: 'from-emerald-500 to-green-600' },
];

// Benefits data imported from separate concern
const benefitsData = {
  money: { id: "money", title: "Money", description: "Monthly income, pay growth, and membership perks.", letter: "M", icon: DollarSign, items: [
    { id: "monthly-income", title: "Monthly Income", subtitle: "Base pay, BAH, BAS, and drill pay from your chart.", content: "This is the \"what do I actually make?\" section. It combines core pay with tax-advantaged allowances and, for some components, drill income.", bullets: ["Base Pay", "Basic Allowance for Housing (BAH)", "Basic Allowance for Subsistence (BAS)", "Drill Pay"], links: [{ text: "Air Force pay and benefits", url: "https://www.airforce.com/pay-and-benefits/air-force-benefits" }, { text: "Pay calculator", url: "https://www.airforce.com/pay-and-benefits/pay-calculator" }, { text: "Guard and Reserve pay info", url: "https://www.airforce.com/pay-and-benefits/air-national-guard-benefits" }] },
    { id: "pay-increases", title: "Pay Increases", subtitle: "Annual increases, promotion increases, and time in service growth.", content: "This section helps explain that Air Force compensation can grow in multiple ways over time instead of staying flat.", bullets: ["Annual Cost of Living Increase", "Promotion Increase", "Time in Service Increase"], links: [{ text: "Current enlisted pay", url: "https://www.airforce.com/pay-and-benefits/air-force-benefits" }, { text: "Estimate earnings", url: "https://www.airforce.com/pay-and-benefits/pay-calculator" }] },
    { id: "membership-perks", title: "Membership Perks", subtitle: "Home loans, exchange, commissary, discounts, and clothing-related value.", content: "", bullets: ["VA Home Loans", "Base Exchange", "Commissary", "Civilian Business Discounts", "Clothing Allowance"], links: [{ text: "VA home loans", url: "https://www.va.gov/housing-assistance/home-loans/" }, { text: "Exchange shopping", url: "https://www.shopmyexchange.com/" }, { text: "Commissary", url: "https://corp.commissaries.com/" }] }
  ]},
  advancement: { id: "advancement", title: "Advancement", description: "Promotion tiers, scholarships, and enlisted commissioning paths.", letter: "A", icon: TrendingUp, items: [
    { id: "promotions", title: "Promotions", subtitle: "Airman, NCO, and SNCO growth stages.", content: "These tiers show how Airmen move from learning the job to leading people and then to leading at a higher organizational level.", bullets: ["Airman Tier", "Non Commissioned Officer (NCO) Tier", "Senior Non Commissioned Officer (SNCO) Tier"], links: [{ text: "Enlisted path", url: "https://www.airforce.com/how-to-join/process/enlisted" }, { text: "Career options", url: "https://www.airforce.com/careers" }] },
    { id: "scholarships", title: "Scholarships and Development Programs", subtitle: "LEAD, SOAR, NECP, and EMDP2.", content: "These programs show that outstanding enlisted Airmen can compete for bigger academic and professional opportunities.", bullets: ["Leaders Encouraging Airmen Development (LEAD)", "Scholarships for Outstanding Airmen to ROTC (SOAR)", "Nurse Enlisted Commissioning Program (NECP)", "Enlisted to Medical Degree Preparatory Program (EMDP2)"], links: [{ text: "AFROTC information", url: "https://www.airuniversity.af.edu/Holm-Center/AFROTC/" }, { text: "Air Force Academy admissions", url: "https://www.academyadmissions.com/" }, { text: "MyAirForceBenefits A-Z", url: "https://myairforcebenefits.us.af.mil/Benefit-Library/Federal-Benefits?type=A+to+Z" }] },
    { id: "enlisted-commissioning", title: "Enlisted Commissioning Programs", subtitle: "Routes from enlisted service toward an officer future.", content: "This is the bigger picture benefit: enlisted service can become a launch point into officer opportunities for qualified Airmen.", bullets: [], links: [{ text: "Officer path", url: "https://www.airforce.com/how-to-join/process/officer" }, { text: "Enlisted overview", url: "https://www.airforce.com/how-to-join/process/enlisted" }] }
  ]},
  travel: { id: "travel", title: "Travel", description: "PCS, TDY, travel expenses, and Space-A opportunities.", letter: "T", icon: Globe, items: [
    { id: "pcs", title: "Permanent Change of Station", subtitle: "Bases in the U.S. and overseas plus relocation support.", content: "", bullets: ["Permanent Change of Duty Station", "Bases in the U.S. and Overseas", "Authorized Relocation Expenses Paid by the USAF"], links: [{ text: "PCS and moving help", url: "https://www.militaryonesource.mil/moving-pcs/" }, { text: "Moving personal property", url: "https://www.militaryonesource.mil/moving-pcs/moving-personal-property/" }, { text: "Air Force lifestyle", url: "https://www.airforce.com/lifestyle" }] },
    { id: "tdy", title: "Temporary Duty and Work Travel", subtitle: "TDY, travel expenses, and working outside the office.", content: "", bullets: ["Temporary Duty (TDY)", "Authorized Travel Expenses Paid by AF", "Opportunity to Work and Learn Outside the Office"], links: [{ text: "Travel and lifestyle", url: "https://www.airforce.com/lifestyle" }, { text: "Travel and move planning", url: "https://www.militaryonesource.mil/moving-pcs/plan-to-move/" }] },
    { id: "space-a", title: "Space Available Travel", subtitle: "Low-cost flights and travel flexibility perks.", content: "", bullets: ["Space Available Travel", "Free-to-Low Cost Flights on AF Aircraft"], links: [{ text: "AMC travel site", url: "https://www.amc.af.mil/AMC-Travel-Site/" }, { text: "Travel resources", url: "https://www.militaryonesource.mil/recreation-travel-shopping/" }] }
  ]},
  training: { id: "training", title: "Training", description: "Basic Military Training, technical training, and upgrade training.", letter: "T", icon: Medal, items: [
    { id: "bmt", title: "Basic Military Training", subtitle: "Foundation, discipline, confidence, and college credit value.", content: "", bullets: ["Earn 4 Semester Hours toward an AAS Degree", "Provides Foundation for AF", "Instills Independence, Discipline, and Confidence"], links: [{ text: "BMT overview", url: "https://www.airforce.com/training/military-training/bmt/overview" }, { text: "BMT preparation", url: "https://www.airforce.com/training/military-training/bmt/preparation" }] },
    { id: "tech-training", title: "Technical Training", subtitle: "Career-field instruction and transferable skill development.", content: "", bullets: ["Similar to Vo-Tech schools but FREE", "Applicable College Credits", "Offers over 120+ Career Options"], links: [{ text: "Training overview", url: "https://www.airforce.com/training" }, { text: "Career fields", url: "https://www.airforce.com/careers" }] },
    { id: "upgrade-training", title: "Upgrade Training", subtitle: "OJT, career requirements, and continued growth in the field.", content: "", bullets: ["OJT available in all Careers", "All Career Requirements Funded by AF"], links: [{ text: "Training path", url: "https://www.airforce.com/training" }, { text: "AFVEC portal", url: "https://afvec.us.af.mil/afvec/" }] }
  ]},
  education: { id: "education", title: "Education", description: "Air University, tuition assistance, GI Bill, and AF COOL.", letter: "E", icon: GraduationCap, items: [
    { id: "air-university", title: "Air University and CCAF", subtitle: "Academic structure, CCAF, and college foundation.", content: "", bullets: ["Air University", "Community College of the Air Force (CCAF)", "Accredited by the Southern Association of Colleges & Schools", "Most careers award Associate of Applied Science Degree"], links: [{ text: "Air University", url: "https://www.airuniversity.af.edu/" }, { text: "CCAF overview", url: "https://www.airuniversity.af.edu/Barnes/CCAF/" }] },
    { id: "tuition-assistance", title: "Tuition Assistance Program", subtitle: "Annual tuition support while serving.", content: "", bullets: ["Annual Tuition Assistance of max $4500 (ADAF/Reserve)", "ANG State determines Tuition"], links: [{ text: "Military Tuition Assistance", url: "https://myairforcebenefits.us.af.mil/Benefit-Library/Federal-Benefits/Military-Tuition-Assistance-%28MilTA%29" }] },
    { id: "professional-dev", title: "Professional Development", subtitle: "PME and professional growth beyond the classroom.", content: "", bullets: ["Professional Development", "Professional Military Education (PME)"], links: [{ text: "Professional military education", url: "https://www.airuniversity.af.edu/" }] },
    { id: "clep-dsst", title: "CLEP and DSST", subtitle: "Test out of college courses at no cost.", content: "", bullets: ["Test out of College Course at NO cost"], links: [{ text: "CLEP exams", url: "https://clep.collegeboard.org/" }, { text: "DSST exams", url: "https://getcollegecredit.com/" }] },
    { id: "mgib", title: "MGIB", subtitle: "Montgomery GI Bill educational support.", content: "", bullets: ["MGIB (AD-Chapter 30) / (SR-Chapter 1606)", "36 mos of financial assistance for educational pursuits", "Can be used at a variety of institutions"], links: [{ text: "VA education benefits", url: "https://www.va.gov/education/" }, { text: "About the GI Bill", url: "https://www.va.gov/education/about-gi-bill-benefits/" }] },
    { id: "post-911", title: "Post 9/11 GI Bill", subtitle: "Education, housing, books, and possible transferability.", content: "", bullets: ["Post 9/11 GI Bill Chapter 33", "36 mos of financial assistance for educational pursuits", "Monthly Housing Allowance", "Money for books and supplies", "Money to help move from a rural area to school", "May be transferred to spouse and child(ren)"], links: [{ text: "GI Bill eligibility", url: "https://www.va.gov/education/eligibility/" }, { text: "Post 9/11 GI Bill", url: "https://www.va.gov/education/about-gi-bill-benefits/post-9-11/" }] },
    { id: "loan-repayment", title: "College Loan Repayment Program", subtitle: "Potential student loan repayment help.", content: "", bullets: ["College Loan Repayment Program", "*Pay up to $20,000 in Federal Student Loans", "*Pay up to $65,000 in Federal Student Loans"], links: [{ text: "Air Force education benefits", url: "https://www.airforce.com/pay-and-benefits/air-force-benefits" }] },
    { id: "af-cool", title: "AF COOL Program", subtitle: "Certifications and credentialing support.", content: "", bullets: ["AF COOL program", "Unlimited Certifications up to $4,500"], links: [{ text: "AF COOL resources", url: "https://afvec.us.af.mil/afvec/af-cool/resources" }, { text: "How to apply", url: "https://afvec.us.af.mil/afvec/af-cool/how-to-apply?ref=themerge" }] }
  ]},
  recreation: { id: "recreation", title: "Recreation", description: "Fitness, sports, outdoor recreation, tickets, and time off.", letter: "R", icon: Dumbbell, items: [
    { id: "physical-rec", title: "Physical Recreation", subtitle: "Sports, gym access, classes, and athlete programs.", content: "", bullets: ["Intramural Sports available", "Fitness/Gym Facilities available for FREE", "Free-to-Low cost Fitness classes", "World Class Athlete Program (WCAP)"], links: [{ text: "MWR and recreation", url: "https://www.militaryonesource.mil/recreation-travel-shopping/" }] },
    { id: "base-rec", title: "Base Recreation", subtitle: "Amenities, reduced-cost facilities, and equipment rentals.", content: "", bullets: ["Free-to-Low Cost Amenities available", "Reduced rate Recreation areas owned or leased by AF", "Quality Equipment Rentals at Low Cost"], links: [{ text: "Base recreation resources", url: "https://www.militaryonesource.mil/recreation-travel-shopping/" }] },
    { id: "outdoor-rec", title: "Outdoor Recreation", subtitle: "Time away from work, adventure, and discounted experiences.", content: "", bullets: ["Average 40-45 hours work week", "30 days of paid time off (PTO) annually", "Extra Time Off"], links: [{ text: "Outdoor recreation resources", url: "https://www.militaryonesource.mil/recreation-travel-shopping/" }] },
    { id: "tickets-travel", title: "Information, Tickets and Travel", subtitle: "Discounted events, travel packages, and low-cost trips.", content: "", bullets: ["Low Cost Travel/Vacation Packages", "Discounted Event tickets"], links: [{ text: "Tickets and leisure resources", url: "https://www.militaryonesource.mil/recreation-travel-shopping/" }] },
    { id: "parks", title: "State and National Park Recreation", subtitle: "Park access and low-cost admission.", content: "", bullets: ["Free-to-Low Cost Park Admission", "Free-to-Low Cost Hunting and Fishing Licenses"], links: [{ text: "Park and outdoor resources", url: "https://www.militaryonesource.mil/recreation-travel-shopping/" }] }
  ]},
  satisfaction: { id: "satisfaction", title: "Satisfaction", description: "Recognition, service, pride, belonging, and teamwork.", letter: "S", icon: Heart, items: [
    { id: "recognition", title: "Recognition", subtitle: "Awards, decorations, and pride in work.", content: "", bullets: ["Awards/Decorations", "Wear of the Uniform"], links: [{ text: "Air Force mission", url: "https://www.airforce.com/mission" }] },
    { id: "service-to-country", title: "Service to Country", subtitle: "Patriotism, tradition, and humanitarian work.", content: "", bullets: ["Service to Country", "Pride/Patriotism", "Tradition", "Humanitarian work"], links: [{ text: "Why serve", url: "https://www.airforce.com/mission" }] },
    { id: "belonging", title: "Belonging", subtitle: "Teamwork, making friends, and shared mission.", content: "", bullets: ["Belonging", "Teamwork", "Making New Friends"], links: [{ text: "Air Force lifestyle", url: "https://www.airforce.com/lifestyle" }] }
  ]},
  security: { id: "security", title: "Security", description: "Job stability, health care, dental, post-service, and hometown service.", letter: "S", icon: Shield, items: [
    { id: "job-security", title: "Job Security", subtitle: "Stable employment and legal reemployment protections.", content: "", bullets: ["*4 or 6 year Commitment", "**6 year Commitment", "No Strikes or Layoffs", "Uniformed Services Employment and Reemployment Rights Act"], links: [{ text: "Benefits overview", url: "https://www.airforce.com/pay-and-benefits" }, { text: "USERRA", url: "https://www.dol.gov/agencies/vets/programs/userra" }] },
    { id: "health-care", title: "Health Care", subtitle: "TRICARE Prime and TRICARE Reserve Select.", content: "", bullets: ["TRICARE Prime", "TRICARE Reserve Select"], links: [{ text: "TRICARE home", url: "https://tricare.mil/" }, { text: "TRICARE Reserve Select", url: "https://tricare.mil/TRS" }] },
    { id: "dental-care", title: "Dental Care", subtitle: "Active duty dental benefits and TRICARE Dental Program.", content: "", bullets: ["Dental care", "Active Duty Dental Program", "TRICARE Dental Program (TDP)"], links: [{ text: "Dental care overview", url: "https://tricare.mil/CoveredServices/Dental" }, { text: "TRICARE Dental Program", url: "https://tricare.mil/CoveredServices/Dental/TDP" }] },
    { id: "post-service", title: "Post Service Benefits", subtitle: "Retirement systems and transition tools.", content: "", bullets: ["Blended Retirement System", "Legacy Retirement (Prior Service Only)", "Boots to Business", "DOD SkillBridge program"], links: [{ text: "Blended Retirement System", url: "https://militarypay.defense.gov/BlendedRetirement/" }, { text: "SkillBridge", url: "https://skillbridge.osd.mil/" }, { text: "Boots to Business", url: "https://www.sba.gov/sbo-learning-platform/boots-business" }] },
    { id: "hometown", title: "Hometown Service", subtitle: "Serve locally near home when available.", content: "", bullets: ["Hometown Service", "Serve Locally near Home"], links: [{ text: "Air National Guard", url: "https://www.airforce.com/ways-to-serve/air-national-guard" }, { text: "Air Force Reserve", url: "https://www.airforce.com/ways-to-serve/air-force-reserve" }] }
  ]},
  support: { id: "support", title: "Support", description: "Family services, self-help, legal services, and life insurance.", letter: "S", icon: Users, items: [
    { id: "family-services", title: "Family Services", subtitle: "Programs for children, parenting, EFMP, leave, and advocacy.", content: "", bullets: ["Child Development Centers", "Child & Youth Programs", "Child Care Aware of America", "Exceptional Family Member Program", "Military Parental Leave Program (MPLP)", "Family Advocacy Programs", "Adoption Assistance", "Military OneSource"], links: [{ text: "Family readiness programs", url: "https://www.militaryonesource.mil/programs/military-family-readiness-programs/" }, { text: "Child Care Aware military support", url: "https://www.childcareaware.org/fee-assistancerespite/military-families/" }, { text: "Family-related benefits A-Z", url: "https://myairforcebenefits.us.af.mil/Benefit-Library/Federal-Benefits?type=A+to+Z" }] },
    { id: "self-help", title: "Self Help", subtitle: "Mental health, chaplain support, and financial advising.", content: "", bullets: ["Mental Health Services", "Chaplain Corps", "Financial Advising"], links: [{ text: "Military OneSource", url: "https://www.militaryonesource.mil/" }, { text: "Confidential counseling", url: "https://www.militaryonesource.mil/benefits/military-family-life-counseling-program/" }] },
    { id: "legal-services", title: "Legal Services", subtitle: "SCRA-related help, assistance services, and naturalization support.", content: "", bullets: ["Servicemembers Civil Relief Act (SCRA)", "Legal Assistance Services", "Naturalization Through Military Service"], links: [{ text: "Military OneSource legal", url: "https://www.militaryonesource.mil/financial-legal/legal/" }, { text: "Naturalization through military service", url: "https://www.uscis.gov/military/naturalization-through-military-service" }] },
    { id: "sgli", title: "Servicemembers Group Life Insurance", subtitle: "SGLI and family protection support.", content: "", bullets: ["Servicemember's Group Life Insurance", "Up to $500,000 of coverage"], links: [{ text: "SGLI details", url: "https://www.va.gov/life-insurance/options-eligibility/sgli/" }, { text: "Family SGLI", url: "https://www.va.gov/life-insurance/options-eligibility/fsgli/" }, { text: "Manage policy", url: "https://www.va.gov/life-insurance/manage-your-policy/" }] }
  ]}
};

const categories = Object.values(benefitsData);
const videosData = [
  { id: "jMxODcBeh5Y", title: "3 MUST KNOW Tips for BMT", desc: "JodywithaWhy shares three essential tips to succeed at Air Force Basic Military Training.", testId: "video-bmt-tips" },
  { id: "j8mCrAqy_vQ", title: "BMT Graduation Ceremony", desc: "Watch an official Air Force Basic Military Training graduation ceremony at Lackland AFB.", testId: "video-bmt-grad" },
  { id: "qLS7AbiFch8", title: "Make BMT a Breeze", desc: "JodywithaWhy on teamwork, attention to detail, and owning mistakes to thrive at Basic Training.", testId: "video-bmt-breeze" },
  { id: "jQ-96Wm4ehU", title: "Airman's Run at BMT", desc: "Experience the iconic 1.5-mile celebratory run that marks a major milestone in Basic Training.", testId: "video-bmt-run" },
  { id: "zRaQyVnqv4Y", title: "BMT Prep Tips", desc: "JodywithaWhy recommends the best ways to prepare for Basic Training including the Aim High app.", testId: "video-bmt-prep" },
  { id: "Z2wdnjPa-08", title: "Things You Don't Know About BMT", desc: "JodywithaWhy reveals insider knowledge about Air Force BMT that most people don't know.", testId: "video-bmt-secrets" },
];
const RWB_STRIPE = 'linear-gradient(90deg, #BF0A30 0%, #BF0A30 33%, #FFFFFF 33%, #FFFFFF 66%, #002868 66%, #002868 100%)';

// --- Utility for error logging (replaces console.error) ---
function logError(context, error) {
  // In production, replace with Sentry/LogRocket. For now, noop in prod.
  if (process.env.NODE_ENV !== 'production') {
    // eslint-disable-next-line no-console
    console.error(`[${context}]`, error);
  }
}

// --- Helper: match a single item against a search query ---
function itemMatchesQuery(item, query) {
  return (
    item.title.toLowerCase().includes(query) ||
    item.subtitle.toLowerCase().includes(query) ||
    item.content.toLowerCase().includes(query) ||
    item.bullets.some(function matchBullet(b) { return b.toLowerCase().includes(query); }) ||
    item.links.some(function matchLink(l) { return l.text.toLowerCase().includes(query); })
  );
}

// --- Extracted Components ---

function AccordionContent({ item, accentColor, dark, lang }) {
  const t = itemTranslations[lang]?.[item.id] || item;
  return (
    <div className="pb-6 px-2 animate-fadeIn" data-testid={`accordion-content-${item.id}`}>
      {t.content && <p className={`mb-4 ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{t.content}</p>}
      {t.bullets.length > 0 && (
        <ul className="space-y-2 mb-5">
          {t.bullets.map((bullet) => (
            <li key={bullet} className={`flex items-start gap-3 ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
              <Star className="w-4 h-4 text-amber-500 mt-0.5 shrink-0 fill-amber-500" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap gap-2">
        {item.links.map((link) => (
          <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${accentColor} text-white text-sm font-semibold rounded-full hover:shadow-lg hover:-translate-y-0.5 transition-all`}
            data-testid={`resource-link-${link.text.toLowerCase().replace(/\s+/g, '-')}`}
          >{link.text}<ExternalLink className="w-3.5 h-3.5" /></a>
        ))}
      </div>
    </div>
  );
}

function AccordionItem({ item, isOpen, onToggle, accentColor, dark, lang }) {
  const t = itemTranslations[lang]?.[item.id] || item;
  return (
    <div className={`border-b ${dark ? 'border-slate-700/50' : 'border-slate-200/80'}`} data-testid={`accordion-item-${item.id}`}>
      <button onClick={onToggle}
        className={`w-full py-5 px-2 flex items-center justify-between text-left transition-colors rounded-lg ${dark ? 'hover:bg-white/5' : 'hover:bg-white/60'}`}
        data-testid={`accordion-trigger-${item.id}`}
      >
        <div className="flex-1 pr-4">
          <h4 className={`font-semibold text-lg ${dark ? 'text-slate-100' : 'text-slate-900'}`}>{t.title}</h4>
          <p className={`text-sm mt-1 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{t.subtitle}</p>
        </div>
        <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${accentColor} flex items-center justify-center transition-transform ${isOpen ? 'rotate-180' : ''}`}>
          <ChevronDown className="w-4 h-4 text-white" />
        </div>
      </button>
      {isOpen && <AccordionContent item={item} accentColor={accentColor} dark={dark} lang={lang} />}
    </div>
  );
}

function CategorySection({ category, index, dark, lang }) {
  const [openItems, setOpenItems] = useState([0]);
  const Icon = category.icon;
  const style = dark ? sectionStylesDark[index % sectionStylesDark.length] : sectionStyles[index % sectionStyles.length];
  const accentColor = (dark ? sectionStylesDark : sectionStyles)[index % sectionStyles.length].accent;
  const ct = categoryTranslations[lang]?.[category.id] || category;
  const toggleItem = useCallback((itemIndex) => {
    setOpenItems(function updateOpen(prev) { return prev.includes(itemIndex) ? prev.filter(function keep(i) { return i !== itemIndex; }) : [...prev, itemIndex]; });
  }, []);
  return (
    <section id={category.id} className={`py-16 scroll-mt-20 ${style.bg}`} data-testid={`section-${category.id}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-8">
          <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${accentColor} flex items-center justify-center shadow-lg`}><Icon className="w-7 h-7 text-white" /></div>
          <div>
            <h2 className={`text-2xl sm:text-3xl font-bold tracking-tight ${dark ? 'text-slate-100' : 'text-slate-900'}`}>{ct.title}</h2>
            <p className={`mt-1 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{ct.description}</p>
          </div>
        </div>
        <div className={`backdrop-blur-sm rounded-2xl shadow-sm border overflow-hidden px-4 ${dark ? 'bg-white/5 border-white/10' : 'bg-white/70 border-white/80'}`}>
          {category.items.map((item, i) => (
            <AccordionItem key={item.id} item={item} isOpen={openItems.includes(i)} onToggle={() => toggleItem(i)} accentColor={accentColor} dark={dark} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PayCalculator({ lang }) {
  const t = ui[lang];
  const [rank, setRank] = useState("E-4");
  const [years, setYears] = useState(2);
  const [result, setResult] = useState(null);
  const [ranks, setRanks] = useState({ enlisted: [], officers: [] });
  const isMounted = useRef(true);
  useEffect(() => { isMounted.current = true; return () => { isMounted.current = false; }; }, []);

  useEffect(function fetchRanks() {
    axios.get(`${API}/ranks`)
      .then(function onSuccess(res) { if (isMounted.current) setRanks(res.data); })
      .catch(function onError(err) { logError("fetchRanks", err); });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- API is a module constant

  useEffect(function fetchPay() {
    axios.post(`${API}/calculate-pay`, { rank, years_of_service: years })
      .then(function onSuccess(res) { if (isMounted.current) setResult(res.data); })
      .catch(function onError(err) { logError("calculatePay", err); });
  }, [rank, years]); // eslint-disable-line react-hooks/exhaustive-deps -- API is a module constant

  return (
    <section id="calculator" className="py-20 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 scroll-mt-20 relative overflow-hidden" data-testid="pay-calculator-section">
      <div className="absolute top-0 left-0 w-96 h-96 bg-red-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-red-500/20 to-blue-500/20 border border-white/10 text-white text-sm font-semibold mb-4"><Calculator className="w-4 h-4" />{t.payCalculator}</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">{t.calcTitle}</h2>
          <p className="text-slate-400 mt-3 max-w-2xl mx-auto">{t.calcDesc}</p>
        </div>
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-8">
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div><label className="block text-slate-300 text-sm font-medium mb-2">{t.selectRank}</label><select value={rank} onChange={e => setRank(e.target.value)} className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:ring-2 focus:ring-red-500 focus:border-transparent" data-testid="rank-select"><optgroup label={t.enlisted}>{ranks.enlisted.map(r => <option key={r.rank} value={r.rank}>{r.rank} - {r.title}</option>)}</optgroup><optgroup label={t.officers}>{ranks.officers.map(r => <option key={r.rank} value={r.rank}>{r.rank} - {r.title}</option>)}</optgroup></select></div>
            <div><label className="block text-slate-300 text-sm font-medium mb-2">{t.yearsOfService}</label><select value={years} onChange={e => setYears(parseInt(e.target.value))} className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:ring-2 focus:ring-red-500 focus:border-transparent" data-testid="years-select">{[0,2,3,4,6,8,10,12,14,16,18,20,22,24,26].map(y => <option key={y} value={y}>{y === 0 ? t.lessThan2 : `${y}+ ${t.yearsPlus}`}</option>)}</select></div>
          </div>
          {result && (
            <div className="bg-gradient-to-br from-white/10 to-white/5 rounded-xl p-6 border border-white/10" data-testid="pay-result">
              <div className="text-center mb-6"><p className="text-slate-400 text-sm mb-1">{result.rank_title}</p><p className="text-slate-300">{years === 0 ? t.lessThan2 : `${years}+ ${t.yrsService}`}</p></div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="text-center p-6 bg-gradient-to-br from-red-500/20 to-red-600/10 rounded-xl border border-red-500/20"><p className="text-slate-300 text-sm mb-2">{t.monthlyPay}</p><p className="text-4xl font-bold text-red-400 font-mono" data-testid="monthly-pay">${result.monthly_base_pay.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p></div>
                <div className="text-center p-6 bg-gradient-to-br from-blue-500/20 to-blue-600/10 rounded-xl border border-blue-500/20"><p className="text-slate-300 text-sm mb-2">{t.annualPay}</p><p className="text-4xl font-bold text-blue-400 font-mono" data-testid="annual-pay">${result.annual_base_pay.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p></div>
              </div>
              <p className="text-slate-500 text-xs text-center mt-6">{t.payDisclaimer}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function HeroSection({ scrollTo, lang, toggleLang, darkMode, toggleDarkMode }) {
  const t = ui[lang];
  const dm = darkMode;
  return (
    <header className="relative min-h-[620px] flex items-center overflow-hidden" data-testid="hero-section">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${IMG_F22}')` }} />
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/80 via-slate-900/70 to-red-950/60"></div>
      <div className="absolute bottom-0 left-0 right-0 h-1.5" style={{ background: RWB_STRIPE }}></div>
      {/* Top bar with language and dark mode */}
      <div className="absolute top-0 left-0 right-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-end gap-3">
          <button onClick={toggleLang}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-white/15 backdrop-blur border border-white/20 text-white hover:bg-white/25 transition-all"
            data-testid="lang-toggle"
          ><Languages className="w-4 h-4" />{lang === 'en' ? 'Espanol' : 'English'}</button>
          <button onClick={toggleDarkMode}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-white/15 backdrop-blur border border-white/20 text-white hover:bg-white/25 transition-all"
            data-testid="dark-mode-toggle"
          >{dm ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}{dm ? t.light : t.dark}</button>
        </div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-amber-400/40 bg-amber-500/15 text-amber-300 text-sm font-bold mb-6 animate-float"><Plane className="w-4 h-4" />{t.heroEyebrow}</div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">{t.heroTitle1}<br /><span className="bg-gradient-to-r from-red-400 via-white to-blue-400 bg-clip-text text-transparent">{t.heroTitle2}</span></h1>
            <p className="text-slate-300 text-lg mt-6 max-w-xl leading-relaxed">{t.heroDesc}</p>
            <div className="flex flex-wrap gap-4 mt-8">
              <button onClick={() => scrollTo('money')} className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-red-600 to-red-500 text-white font-bold rounded-full hover:shadow-xl hover:shadow-red-500/30 hover:-translate-y-0.5 transition-all" data-testid="start-exploring-btn">{t.startExploring}</button>
              <button onClick={() => scrollTo('calculator')} className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 backdrop-blur border border-white/25 text-white font-bold rounded-full hover:bg-white/20 transition-all" data-testid="pay-calculator-btn"><Calculator className="w-5 h-5" />{t.payCalculator}</button>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-2xl" data-testid="recruiter-card">
            <h3 className="text-xl font-bold text-white mb-4">{t.contactRecruiter}</h3>
            <div className="flex justify-center mb-6">
              <div className="bg-white rounded-xl p-3">
                <QRCodeSVG value="mailto:Efrain.cruz_torres@us.af.mil" size={140} level="M" />
              </div>
            </div>
            <p className="text-slate-400 text-xs text-center mb-5">{lang === 'es' ? 'Escanea para contactar' : 'Scan to contact'}</p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-red-500/20 to-red-600/10 border border-red-500/20 rounded-xl p-4"><p className="text-red-300 text-sm font-bold mb-2">{t.recruiterLabel}</p><p className="text-white font-medium">SrA Efrain Cruz</p></div>
              <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 border border-blue-500/20 rounded-xl p-4"><p className="text-blue-300 text-sm font-bold mb-2">{t.emailLabel}</p><a href="mailto:Efrain.cruz_torres@us.af.mil" className="text-white font-medium hover:text-amber-300 transition-colors text-sm break-all" data-testid="recruiter-email">Efrain.cruz_torres@us.af.mil</a></div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function AircraftStrip() {
  const aircraft = useMemo(() => [
    { src: IMG_B2, alt: "B-2 Spirit Stealth Bomber" },
    { src: IMG_A10, alt: "A-10 Thunderbolt II Warthog" },
    { src: IMG_F22, alt: "F-22 Raptor" }
  ], []);
  return (
    <div className="grid grid-cols-3 gap-0" data-testid="aircraft-strip">
      {aircraft.map(ac => (
        <div key={ac.alt} className="h-48 overflow-hidden relative group">
          <img src={ac.src} alt={ac.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        </div>
      ))}
    </div>
  );
}

function VideosSection({ dark, lang }) {
  const t = ui[lang];
  return (
    <section className={`py-20 transition-colors duration-300 ${dark ? 'bg-slate-900' : 'bg-gradient-to-br from-amber-50 via-white to-sky-50'}`} data-testid="videos-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold mb-4 ${dark ? 'bg-blue-500/20 text-blue-300' : 'bg-gradient-to-r from-red-100 to-blue-100 text-blue-800'}`}><Play className="w-4 h-4" />{t.videosEyebrow}</div>
          <h2 className={`text-2xl sm:text-3xl font-bold tracking-tight ${dark ? 'text-slate-100' : 'text-slate-900'}`}>{t.videosTitle}</h2>
          <p className={`mt-2 max-w-2xl mx-auto ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{t.videosDesc}</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videosData.map(video => {
            const vt = videoTranslations[lang]?.[video.id] || video;
            return (
              <div key={video.id} className={`rounded-2xl shadow-lg overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all ${dark ? 'bg-slate-800 border border-slate-700' : 'bg-white'}`} data-testid={video.testId}>
                <div className="aspect-video"><iframe className="w-full h-full" src={`https://www.youtube.com/embed/${video.id}`} title={vt.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe></div>
                <div className="p-5"><h3 className={`font-bold ${dark ? 'text-slate-100' : 'text-slate-900'}`}>{vt.title}</h3><p className={`text-sm mt-2 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{vt.desc}</p></div>
              </div>
            );
          })}
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <a href="https://www.youtube.com/c/jodywithawhy" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-red-600 to-red-500 text-white font-bold rounded-full hover:shadow-xl hover:shadow-red-500/30 hover:-translate-y-0.5 transition-all" data-testid="youtube-jody-link"><Play className="w-5 h-5" />{t.jodyChannel}<ExternalLink className="w-4 h-4" /></a>
          <a href="https://www.youtube.com/@USAirForceRecruiting" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-blue-700 to-blue-600 text-white font-bold rounded-full hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all" data-testid="youtube-channel-link"><Play className="w-5 h-5" />{t.afRecruiting}<ExternalLink className="w-4 h-4" /></a>
        </div>
      </div>
    </section>
  );
}

function CompareCalculator({ lang }) {
  const isEs = lang === 'es';
  const [civSalary, setCivSalary] = useState(35000);
  const [rank, setRank] = useState("E-4");
  const [years, setYears] = useState(2);
  const [afData, setAfData] = useState(null);
  const [ranks, setRanks] = useState({ enlisted: [], officers: [] });
  const isMounted = useRef(true);
  useEffect(() => { isMounted.current = true; return () => { isMounted.current = false; }; }, []);
  useEffect(function fetchRanks() {
    axios.get(`${API}/ranks`).then(function ok(res) { if (isMounted.current) setRanks(res.data); }).catch(function er(e) { logError("cmpRanks", e); });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(function fetchPay() {
    axios.post(`${API}/calculate-pay`, { rank, years_of_service: years }).then(function ok(res) { if (isMounted.current) setAfData(res.data); }).catch(function er(e) { logError("cmpPay", e); });
  }, [rank, years]); // eslint-disable-line react-hooks/exhaustive-deps

  const bah = 1200; const bas = 452;
  const afTotal = afData ? (afData.monthly_base_pay + bah + bas) * 12 : 0;
  const tricare = 7200; const tuition = 4500; const leave = 3000;
  const afTotalComp = afTotal + tricare + tuition + leave;
  const diff = afTotalComp - civSalary;

  const fmt = (n) => '$' + Math.round(n).toLocaleString('en-US');

  return (
    <section id="compare" className="py-20 bg-gradient-to-br from-indigo-950 via-slate-900 to-blue-950 scroll-mt-20 relative overflow-hidden" data-testid="compare-calculator">
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl"></div>
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-emerald-500/20 to-blue-500/20 border border-white/10 text-white text-sm font-semibold mb-4"><BarChart3 className="w-4 h-4" />{isEs ? 'Comparador de Beneficios' : 'Benefits Comparison'}</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">{isEs ? 'Fuerza Aerea vs. Trabajo Civil' : 'Air Force vs. Civilian Job'}</h2>
          <p className="text-slate-400 mt-3 max-w-2xl mx-auto">{isEs ? 'Compara la compensacion total de la Fuerza Aerea con un salario civil.' : 'Compare total Air Force compensation against a civilian salary.'}</p>
        </div>
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-8">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div><label className="block text-slate-300 text-sm font-medium mb-2">{isEs ? 'Salario Civil Anual' : 'Civilian Annual Salary'}</label><input type="number" value={civSalary} onChange={e => setCivSalary(Number(e.target.value))} className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent" data-testid="civ-salary-input" /></div>
            <div><label className="block text-slate-300 text-sm font-medium mb-2">{isEs ? 'Rango AF' : 'AF Rank'}</label><select value={rank} onChange={e => setRank(e.target.value)} className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent" data-testid="cmp-rank-select"><optgroup label={isEs ? 'Alistados' : 'Enlisted'}>{ranks.enlisted.map(r => <option key={r.rank} value={r.rank}>{r.rank} - {r.title}</option>)}</optgroup><optgroup label={isEs ? 'Oficiales' : 'Officers'}>{ranks.officers.map(r => <option key={r.rank} value={r.rank}>{r.rank} - {r.title}</option>)}</optgroup></select></div>
            <div><label className="block text-slate-300 text-sm font-medium mb-2">{isEs ? 'Anos de Servicio' : 'Years of Service'}</label><select value={years} onChange={e => setYears(parseInt(e.target.value))} className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent" data-testid="cmp-years-select">{[0,2,4,6,8,10,12,16,20].map(y => <option key={y} value={y}>{y === 0 ? (isEs ? 'Menos de 2' : 'Less than 2') : `${y}+`}</option>)}</select></div>
          </div>
          {afData && (
            <div className="grid md:grid-cols-2 gap-6" data-testid="compare-results">
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                <h3 className="text-lg font-bold text-white mb-4">{isEs ? 'Trabajo Civil' : 'Civilian Job'}</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between"><span className="text-slate-400">{isEs ? 'Salario Anual' : 'Annual Salary'}</span><span className="text-white font-mono">{fmt(civSalary)}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">{isEs ? 'Seguro Medico (tu pago)' : 'Health Insurance (your cost)'}</span><span className="text-red-400 font-mono">-{fmt(7200)}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">{isEs ? 'Educacion (tu pago)' : 'Education (your cost)'}</span><span className="text-red-400 font-mono">-{fmt(4500)}</span></div>
                  <div className="border-t border-slate-600 pt-3 flex justify-between"><span className="text-white font-bold">{isEs ? 'Valor Neto' : 'Net Value'}</span><span className="text-white font-bold font-mono">{fmt(civSalary - 11700)}</span></div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-emerald-900/30 to-emerald-800/20 rounded-xl p-6 border border-emerald-500/30">
                <h3 className="text-lg font-bold text-white mb-4">{isEs ? 'Fuerza Aerea' : 'Air Force'} ({afData.rank_title.split(' (')[0]})</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between"><span className="text-slate-300">{isEs ? 'Pago Base Anual' : 'Annual Base Pay'}</span><span className="text-white font-mono">{fmt(afData.annual_base_pay)}</span></div>
                  <div className="flex justify-between"><span className="text-slate-300">BAH ({isEs ? 'Vivienda' : 'Housing'})</span><span className="text-emerald-400 font-mono">+{fmt(bah * 12)}</span></div>
                  <div className="flex justify-between"><span className="text-slate-300">BAS ({isEs ? 'Alimentacion' : 'Food'})</span><span className="text-emerald-400 font-mono">+{fmt(bas * 12)}</span></div>
                  <div className="flex justify-between"><span className="text-slate-300">TRICARE ({isEs ? 'Salud Gratis' : 'Free Healthcare'})</span><span className="text-emerald-400 font-mono">+{fmt(tricare)}</span></div>
                  <div className="flex justify-between"><span className="text-slate-300">{isEs ? 'Asist. Matricula' : 'Tuition Assistance'}</span><span className="text-emerald-400 font-mono">+{fmt(tuition)}</span></div>
                  <div className="flex justify-between"><span className="text-slate-300">30 {isEs ? 'dias PTO' : 'days PTO'}</span><span className="text-emerald-400 font-mono">+{fmt(leave)}</span></div>
                  <div className="border-t border-emerald-500/30 pt-3 flex justify-between"><span className="text-white font-bold">{isEs ? 'Compensacion Total' : 'Total Compensation'}</span><span className="text-emerald-400 font-bold font-mono">{fmt(afTotalComp)}</span></div>
                </div>
              </div>
              <div className="md:col-span-2 text-center p-5 rounded-xl bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-500/20">
                <p className="text-slate-400 text-sm mb-1">{isEs ? 'Diferencia en Compensacion Total' : 'Total Compensation Difference'}</p>
                <p className={`text-3xl font-bold font-mono ${diff >= 0 ? 'text-emerald-400' : 'text-red-400'}`} data-testid="compare-diff">{diff >= 0 ? '+' : ''}{fmt(diff)}/{isEs ? 'ano' : 'yr'}</p>
                <p className="text-slate-500 text-xs mt-2">{isEs ? '* BAH promedio estimado. El valor real varia por ubicacion.' : '* Estimated avg BAH. Actual varies by location.'}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function QRDeepLinks({ lang }) {
  const isEs = lang === 'es';
  const [copied, setCopied] = useState(null);
  const baseUrl = window.location.origin + window.location.pathname;

  const sections = useMemo(() => [
    ...categories.map(cat => {
      const ct = categoryTranslations[lang]?.[cat.id] || cat;
      return { id: cat.id, label: ct.title, url: `${baseUrl}#${cat.id}` };
    }),
    { id: 'calculator', label: isEs ? 'Calculadora' : 'Calculator', url: `${baseUrl}#calculator` },
    { id: 'compare', label: isEs ? 'Comparador' : 'Compare', url: `${baseUrl}#compare` },
  ], [baseUrl, lang, isEs]);

  const handleCopy = useCallback((url, id) => {
    navigator.clipboard.writeText(url);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  }, []);

  return (
    <section className="py-20 bg-gradient-to-br from-violet-50 via-white to-blue-50" data-testid="qr-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-violet-100 to-blue-100 text-violet-800 text-sm font-semibold mb-4"><QrCode className="w-4 h-4" />{isEs ? 'Codigos QR' : 'QR Codes'}</div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">{isEs ? 'Codigos QR para Secciones' : 'Section QR Codes'}</h2>
          <p className="text-slate-500 mt-2 max-w-2xl mx-auto">{isEs ? 'Escanea o comparte enlaces directos a cualquier seccion de beneficios.' : 'Scan or share direct links to any benefits section.'}</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {sections.map(sec => (
            <div key={sec.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col items-center hover:shadow-md transition-shadow" data-testid={`qr-${sec.id}`}>
              <div className="bg-white p-2 rounded-lg mb-3">
                <QRCodeSVG value={sec.url} size={100} level="M" />
              </div>
              <p className="text-slate-900 text-sm font-semibold text-center mb-2">{sec.label}</p>
              <button onClick={() => handleCopy(sec.url, sec.id)}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
                data-testid={`copy-${sec.id}`}
              >
                {copied === sec.id ? <><Check className="w-3 h-3 text-emerald-500" />{isEs ? 'Copiado' : 'Copied'}</> : <><Copy className="w-3 h-3" />{isEs ? 'Copiar' : 'Copy Link'}</>}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SiteFooter({ lang }) {
  const t = ui[lang];
  return (
    <footer className="relative overflow-hidden" data-testid="footer">
      <div className="h-1.5" style={{ background: RWB_STRIPE }}></div>
      <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-400">{t.footerText}</p>
          <div className="flex justify-center gap-6 mt-6"><a href="mailto:Efrain.cruz_torres@us.af.mil" className="text-slate-400 hover:text-red-400 transition-colors"><Mail className="w-5 h-5" /></a></div>
        </div>
      </div>
    </footer>
  );
}

// --- Custom Hooks ---

function useDarkMode() {
  const [darkMode, setDarkMode] = useState(function initDark() { return localStorage.getItem('af-dark-mode') === 'true'; });
  useEffect(function persistDarkMode() { localStorage.setItem('af-dark-mode', String(darkMode)); }, [darkMode]);
  const toggle = useCallback(function toggleDark() { setDarkMode(function flip(prev) { return !prev; }); }, []);
  return [darkMode, toggle];
}

function useActiveSection() {
  const [activeSection, setActiveSection] = useState('money');
  useEffect(function setupScrollSpy() {
    function handleScroll() {
      const scrollPosition = window.scrollY + 150;
      for (let i = categories.length - 1; i >= 0; i--) {
        const section = document.getElementById(categories[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(categories[i].id);
          break;
        }
      }
    }
    window.addEventListener('scroll', handleScroll);
    return function cleanup() { window.removeEventListener('scroll', handleScroll); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- categories is a module constant
  return activeSection;
}

function useBenefitSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const searchResults = useMemo(function computeResults() {
    if (!searchQuery.trim()) return null;
    const q = searchQuery.toLowerCase();
    const results = [];
    categories.forEach(function filterCategory(cat, catIdx) {
      const matchingItems = cat.items.filter(function matchItem(item) { return itemMatchesQuery(item, q); });
      if (matchingItems.length > 0) {
        results.push({ ...cat, items: matchingItems, originalIndex: catIdx });
      }
    });
    return results;
  }, [searchQuery]); // eslint-disable-line react-hooks/exhaustive-deps -- categories is a module constant
  return { searchQuery, setSearchQuery, searchResults };
}

function useScrollTo() {
  return useCallback(function scrollToId(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);
}

function useLanguage() {
  const [lang, setLang] = useState(function initLang() { return localStorage.getItem('af-lang') || 'en'; });
  useEffect(function persistLang() { localStorage.setItem('af-lang', lang); }, [lang]);
  const toggle = useCallback(function toggleLang() { setLang(function flip(prev) { return prev === 'en' ? 'es' : 'en'; }); }, []);
  return [lang, toggle];
}

// --- Extracted: Nav, SearchBar, BenefitSections ---

function StickyNav({ dm, activeSection, scrollTo, lang }) {
  const t = ui[lang];
  return (
    <nav className={`sticky top-0 z-50 backdrop-blur-lg border-b shadow-sm transition-colors duration-300 ${dm ? 'bg-slate-900/95 border-slate-700' : 'bg-white/90 border-slate-200'}`} data-testid="sticky-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 py-3 overflow-x-auto scrollbar-hide">
          {categories.map((cat, i) => {
            const CatIcon = cat.icon;
            const s = sectionStyles[i % sectionStyles.length];
            const isActive = activeSection === cat.id;
            const ct = categoryTranslations[lang]?.[cat.id] || cat;
            const activeClass = `bg-gradient-to-r ${s.accent} text-white shadow-md`;
            const inactiveClass = dm ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-slate-100 text-slate-700 hover:bg-slate-200';
            return (
              <button key={cat.id} onClick={() => scrollTo(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${isActive ? activeClass : inactiveClass}`}
                data-testid={`nav-chip-${cat.id}`}
              ><CatIcon className="w-4 h-4" />{ct.title}</button>
            );
          })}
          <button onClick={() => scrollTo('calculator')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${dm ? 'bg-blue-700 text-white hover:bg-blue-600' : 'bg-gradient-to-r from-slate-800 to-slate-900 text-white'} hover:shadow-md`}
            data-testid="nav-chip-calculator"
          ><Calculator className="w-4 h-4" />{t.calculator}</button>
        </div>
      </div>
    </nav>
  );
}

function SearchBar({ dm, searchQuery, setSearchQuery, searchResults, lang }) {
  const t = ui[lang];
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 no-print" data-testid="search-print-bar">
      <div className="relative">
        <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${dm ? 'text-slate-500' : 'text-slate-400'}`} />
        <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
          placeholder={t.searchPlaceholder}
          className={`w-full pl-12 pr-10 py-3.5 rounded-xl shadow-sm transition-colors duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${dm ? 'bg-slate-800 border border-slate-700 text-slate-100 placeholder:text-slate-500' : 'bg-white border border-slate-200 text-slate-800 placeholder:text-slate-400'}`}
          data-testid="search-input"
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery('')} className={`absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${dm ? 'bg-slate-700 hover:bg-slate-600' : 'bg-slate-100 hover:bg-slate-200'}`} data-testid="search-clear-btn">
            <X className={`w-4 h-4 ${dm ? 'text-slate-400' : 'text-slate-500'}`} />
          </button>
        )}
      </div>
      {searchResults !== null && (
        <p className={`mt-3 text-sm ${dm ? 'text-slate-400' : 'text-slate-500'}`} data-testid="search-result-count">
          {searchResults.length === 0
            ? `${t.noFoundFor} "${searchQuery}"`
            : `${t.found} ${searchResults.reduce((sum, r) => sum + r.items.length, 0)} ${t.foundBenefits} ${searchResults.length} ${t.foundCategories}`}
        </p>
      )}
    </div>
  );
}

function BenefitSections({ searchResults, dm, lang }) {
  const t = ui[lang];
  if (searchResults === null) {
    return categories.map((category, index) => (
      <CategorySection key={category.id} category={category} index={index} dark={dm} lang={lang} />
    ));
  }
  if (searchResults.length > 0) {
    return searchResults.map(cat => (
      <CategorySection key={cat.id} category={cat} index={cat.originalIndex} dark={dm} lang={lang} />
    ));
  }
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center no-print" data-testid="no-results">
      <Search className={`w-12 h-12 mx-auto mb-4 ${dm ? 'text-slate-600' : 'text-slate-300'}`} />
      <h3 className={`text-xl font-bold ${dm ? 'text-slate-300' : 'text-slate-700'}`}>{t.noResults}</h3>
      <p className={`mt-2 ${dm ? 'text-slate-500' : 'text-slate-500'}`}>{t.noResultsHint}</p>
    </div>
  );
}

// --- Main App (reduced complexity) ---

function App() {
  const [darkMode, toggleDarkMode] = useDarkMode();
  const [lang, toggleLang] = useLanguage();
  const activeSection = useActiveSection();
  const { searchQuery, setSearchQuery, searchResults } = useBenefitSearch();
  const scrollTo = useScrollTo();
  const t = ui[lang];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-slate-950' : 'bg-gradient-to-b from-blue-50 to-white'}`} data-testid="app-container">
      <HeroSection scrollTo={scrollTo} lang={lang} toggleLang={toggleLang} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <AircraftStrip />
      <StickyNav dm={darkMode} activeSection={activeSection} scrollTo={scrollTo} lang={lang} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className={`rounded-2xl p-6 print-note transition-colors duration-300 ${darkMode ? 'bg-slate-800/50 border border-slate-700 text-slate-300' : 'bg-gradient-to-r from-blue-50 to-red-50 border border-blue-200/50 text-slate-700'}`} data-testid="note-section">
          <p className="text-sm leading-relaxed">{t.noteText}</p>
        </div>
      </div>
      <SearchBar dm={darkMode} searchQuery={searchQuery} setSearchQuery={setSearchQuery} searchResults={searchResults} lang={lang} />
      <BenefitSections searchResults={searchResults} dm={darkMode} lang={lang} />
      <PayCalculator lang={lang} />
      <CompareCalculator lang={lang} />
      <VideosSection dark={darkMode} lang={lang} />
      <QRDeepLinks lang={lang} />
      <SiteFooter lang={lang} />
    </div>
  );
}

export default App;
