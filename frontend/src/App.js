import { useState, useEffect } from "react";
import "@/App.css";
import axios from "axios";
import {
  DollarSign, TrendingUp, Plane, Globe,
  GraduationCap, Dumbbell, Heart, Shield, Users, Calculator,
  Mail, ExternalLink, Medal, ChevronDown, Play, Star,
  Search, X, Moon, Sun
} from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Aircraft images
const IMG_B2 = "https://images.unsplash.com/photo-1511114130783-0662d162e457?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzOTB8MHwxfHNlYXJjaHwxfHxCLTIlMjBTcGlyaXQlMjBzdGVhbHRoJTIwYm9tYmVyJTIwZmx5aW5nfGVufDB8fHx8MTc3NjM0NDY2Mnww&ixlib=rb-4.1.0&q=85";
const IMG_A10 = "https://images.unsplash.com/photo-1748529860555-cdaead1b82af?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHwzfHxBLTEwJTIwVGh1bmRlcmJvbHQlMjBXYXJ0aG9nJTIwbWlsaXRhcnklMjBhaXJjcmFmdHxlbnwwfHx8fDE3NzYzNDQ2NjJ8MA&ixlib=rb-4.1.0&q=85";
const IMG_F22 = "https://images.unsplash.com/photo-1691413067263-3f237f13ddcd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTF8MHwxfHNlYXJjaHwyfHxGLTIyJTIwUmFwdG9yJTIwZmlnaHRlciUyMGpldHxlbnwwfHx8fDE3NzYzNDQ2NjJ8MA&ixlib=rb-4.1.0&q=85";

// Section color configs - light mode
const sectionStyles = [
  { bg: 'bg-gradient-to-br from-red-50 via-white to-blue-50', accent: 'from-red-500 to-red-600', badge: 'bg-red-500' },
  { bg: 'bg-gradient-to-br from-indigo-50 via-white to-purple-50', accent: 'from-indigo-500 to-violet-600', badge: 'bg-indigo-500' },
  { bg: 'bg-gradient-to-br from-sky-50 via-white to-cyan-50', accent: 'from-sky-500 to-blue-600', badge: 'bg-sky-500' },
  { bg: 'bg-gradient-to-br from-rose-50 via-white to-pink-50', accent: 'from-rose-500 to-pink-600', badge: 'bg-rose-500' },
  { bg: 'bg-gradient-to-br from-fuchsia-50 via-white to-violet-50', accent: 'from-fuchsia-500 to-purple-600', badge: 'bg-fuchsia-500' },
  { bg: 'bg-gradient-to-br from-teal-50 via-white to-emerald-50', accent: 'from-teal-500 to-emerald-600', badge: 'bg-teal-500' },
  { bg: 'bg-gradient-to-br from-amber-50 via-white to-orange-50', accent: 'from-amber-500 to-orange-600', badge: 'bg-amber-500' },
  { bg: 'bg-gradient-to-br from-cyan-50 via-white to-blue-50', accent: 'from-cyan-500 to-blue-600', badge: 'bg-cyan-500' },
  { bg: 'bg-gradient-to-br from-emerald-50 via-white to-lime-50', accent: 'from-emerald-500 to-green-600', badge: 'bg-emerald-500' },
];

// Section color configs - dark mode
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

// MATTERSSS Benefits Data
const benefitsData = {
  money: {
    id: "money", title: "Money", description: "Monthly income, pay growth, and membership perks.",
    letter: "M", icon: DollarSign,
    items: [
      {
        title: "Monthly Income", subtitle: "Base pay, BAH, BAS, and drill pay from your chart.",
        content: "This is the \"what do I actually make?\" section. It combines core pay with tax-advantaged allowances and, for some components, drill income.",
        bullets: ["Base Pay", "Basic Allowance for Housing (BAH)", "Basic Allowance for Subsistence (BAS)", "Drill Pay"],
        links: [
          { text: "Air Force pay and benefits", url: "https://www.airforce.com/pay-and-benefits/air-force-benefits" },
          { text: "Pay calculator", url: "https://www.airforce.com/pay-and-benefits/pay-calculator" },
          { text: "Guard and Reserve pay info", url: "https://www.airforce.com/pay-and-benefits/air-national-guard-benefits" }
        ]
      },
      {
        title: "Pay Increases", subtitle: "Annual increases, promotion increases, and time in service growth.",
        content: "This section helps explain that Air Force compensation can grow in multiple ways over time instead of staying flat.",
        bullets: ["Annual Cost of Living Increase", "Promotion Increase", "Time in Service Increase"],
        links: [
          { text: "Current enlisted pay", url: "https://www.airforce.com/pay-and-benefits/air-force-benefits" },
          { text: "Estimate earnings", url: "https://www.airforce.com/pay-and-benefits/pay-calculator" }
        ]
      },
      {
        title: "Membership Perks", subtitle: "Home loans, exchange, commissary, discounts, and clothing-related value.",
        content: "",
        bullets: ["VA Home Loans", "Base Exchange", "Commissary", "Civilian Business Discounts", "Clothing Allowance"],
        links: [
          { text: "VA home loans", url: "https://www.va.gov/housing-assistance/home-loans/" },
          { text: "Exchange shopping", url: "https://www.shopmyexchange.com/" },
          { text: "Commissary", url: "https://corp.commissaries.com/" }
        ]
      }
    ]
  },
  advancement: {
    id: "advancement", title: "Advancement", description: "Promotion tiers, scholarships, and enlisted commissioning paths.",
    letter: "A", icon: TrendingUp,
    items: [
      {
        title: "Promotions", subtitle: "Airman, NCO, and SNCO growth stages.",
        content: "These tiers show how Airmen move from learning the job to leading people and then to leading at a higher organizational level.",
        bullets: ["Airman Tier", "Non Commissioned Officer (NCO) Tier", "Senior Non Commissioned Officer (SNCO) Tier"],
        links: [
          { text: "Enlisted path", url: "https://www.airforce.com/how-to-join/process/enlisted" },
          { text: "Career options", url: "https://www.airforce.com/careers" }
        ]
      },
      {
        title: "Scholarships and Development Programs", subtitle: "LEAD, SOAR, NECP, and EMDP2.",
        content: "These programs show that outstanding enlisted Airmen can compete for bigger academic and professional opportunities.",
        bullets: ["Leaders Encouraging Airmen Development (LEAD)", "Scholarships for Outstanding Airmen to ROTC (SOAR)", "Nurse Enlisted Commissioning Program (NECP)", "Enlisted to Medical Degree Preparatory Program (EMDP2)"],
        links: [
          { text: "AFROTC information", url: "https://www.airuniversity.af.edu/Holm-Center/AFROTC/" },
          { text: "Air Force Academy admissions", url: "https://www.academyadmissions.com/" },
          { text: "MyAirForceBenefits A-Z", url: "https://myairforcebenefits.us.af.mil/Benefit-Library/Federal-Benefits?type=A+to+Z" }
        ]
      },
      {
        title: "Enlisted Commissioning Programs", subtitle: "Routes from enlisted service toward an officer future.",
        content: "This is the bigger picture benefit: enlisted service can become a launch point into officer opportunities for qualified Airmen.",
        bullets: [],
        links: [
          { text: "Officer path", url: "https://www.airforce.com/how-to-join/process/officer" },
          { text: "Enlisted overview", url: "https://www.airforce.com/how-to-join/process/enlisted" }
        ]
      }
    ]
  },
  travel: {
    id: "travel", title: "Travel", description: "PCS, TDY, travel expenses, and Space-A opportunities.",
    letter: "T", icon: Globe,
    items: [
      {
        title: "Permanent Change of Station", subtitle: "Bases in the U.S. and overseas plus relocation support.",
        content: "",
        bullets: ["Permanent Change of Duty Station", "Bases in the U.S. and Overseas", "Authorized Relocation Expenses Paid by the USAF"],
        links: [
          { text: "PCS and moving help", url: "https://www.militaryonesource.mil/moving-pcs/" },
          { text: "Moving personal property", url: "https://www.militaryonesource.mil/moving-pcs/moving-personal-property/" },
          { text: "Air Force lifestyle", url: "https://www.airforce.com/lifestyle" }
        ]
      },
      {
        title: "Temporary Duty and Work Travel", subtitle: "TDY, travel expenses, and working outside the office.",
        content: "",
        bullets: ["Temporary Duty (TDY)", "Authorized Travel Expenses Paid by AF", "Opportunity to Work and Learn Outside the Office"],
        links: [
          { text: "Travel and lifestyle", url: "https://www.airforce.com/lifestyle" },
          { text: "Travel and move planning", url: "https://www.militaryonesource.mil/moving-pcs/plan-to-move/" }
        ]
      },
      {
        title: "Space Available Travel", subtitle: "Low-cost flights and travel flexibility perks.",
        content: "",
        bullets: ["Space Available Travel", "Free-to-Low Cost Flights on AF Aircraft"],
        links: [
          { text: "AMC travel site", url: "https://www.amc.af.mil/AMC-Travel-Site/" },
          { text: "Travel resources", url: "https://www.militaryonesource.mil/recreation-travel-shopping/" }
        ]
      }
    ]
  },
  training: {
    id: "training", title: "Training", description: "Basic Military Training, technical training, and upgrade training.",
    letter: "T", icon: Medal,
    items: [
      {
        title: "Basic Military Training", subtitle: "Foundation, discipline, confidence, and college credit value.",
        content: "",
        bullets: ["Earn 4 Semester Hours toward an AAS Degree", "Provides Foundation for AF", "Instills Independence, Discipline, and Confidence"],
        links: [
          { text: "BMT overview", url: "https://www.airforce.com/training/military-training/bmt/overview" },
          { text: "BMT preparation", url: "https://www.airforce.com/training/military-training/bmt/preparation" }
        ]
      },
      {
        title: "Technical Training", subtitle: "Career-field instruction and transferable skill development.",
        content: "",
        bullets: ["Similar to Vo-Tech schools but FREE", "Applicable College Credits", "Offers over 120+ Career Options"],
        links: [
          { text: "Training overview", url: "https://www.airforce.com/training" },
          { text: "Career fields", url: "https://www.airforce.com/careers" }
        ]
      },
      {
        title: "Upgrade Training", subtitle: "OJT, career requirements, and continued growth in the field.",
        content: "",
        bullets: ["OJT available in all Careers", "All Career Requirements Funded by AF"],
        links: [
          { text: "Training path", url: "https://www.airforce.com/training" },
          { text: "AFVEC portal", url: "https://afvec.us.af.mil/afvec/" }
        ]
      }
    ]
  },
  education: {
    id: "education", title: "Education", description: "Air University, tuition assistance, GI Bill, and AF COOL.",
    letter: "E", icon: GraduationCap,
    items: [
      {
        title: "Air University and CCAF", subtitle: "Academic structure, CCAF, and college foundation.",
        content: "",
        bullets: ["Air University", "Community College of the Air Force (CCAF)", "Accredited by the Southern Association of Colleges & Schools", "Most careers award Associate of Applied Science Degree"],
        links: [
          { text: "Air University", url: "https://www.airuniversity.af.edu/" },
          { text: "CCAF overview", url: "https://www.airuniversity.af.edu/Barnes/CCAF/" }
        ]
      },
      {
        title: "Tuition Assistance Program", subtitle: "Annual tuition support while serving.",
        content: "",
        bullets: ["Annual Tuition Assistance of max $4500 (ADAF/Reserve)", "ANG State determines Tuition"],
        links: [{ text: "Military Tuition Assistance", url: "https://myairforcebenefits.us.af.mil/Benefit-Library/Federal-Benefits/Military-Tuition-Assistance-%28MilTA%29" }]
      },
      {
        title: "Professional Development", subtitle: "PME and professional growth beyond the classroom.",
        content: "",
        bullets: ["Professional Development", "Professional Military Education (PME)"],
        links: [{ text: "Professional military education", url: "https://www.airuniversity.af.edu/" }]
      },
      {
        title: "CLEP and DSST", subtitle: "Test out of college courses at no cost.",
        content: "",
        bullets: ["Test out of College Course at NO cost"],
        links: [
          { text: "CLEP exams", url: "https://clep.collegeboard.org/" },
          { text: "DSST exams", url: "https://getcollegecredit.com/" }
        ]
      },
      {
        title: "MGIB", subtitle: "Montgomery GI Bill educational support.",
        content: "",
        bullets: ["MGIB (AD-Chapter 30) / (SR-Chapter 1606)", "36 mos of financial assistance for educational pursuits", "Can be used at a variety of institutions"],
        links: [
          { text: "VA education benefits", url: "https://www.va.gov/education/" },
          { text: "About the GI Bill", url: "https://www.va.gov/education/about-gi-bill-benefits/" }
        ]
      },
      {
        title: "Post 9/11 GI Bill", subtitle: "Education, housing, books, and possible transferability.",
        content: "",
        bullets: ["Post 9/11 GI Bill Chapter 33", "36 mos of financial assistance for educational pursuits", "Monthly Housing Allowance", "Money for books and supplies", "Money to help move from a rural area to school", "May be transferred to spouse and child(ren)"],
        links: [
          { text: "GI Bill eligibility", url: "https://www.va.gov/education/eligibility/" },
          { text: "Post 9/11 GI Bill", url: "https://www.va.gov/education/about-gi-bill-benefits/post-9-11/" }
        ]
      },
      {
        title: "College Loan Repayment Program", subtitle: "Potential student loan repayment help.",
        content: "",
        bullets: ["College Loan Repayment Program", "*Pay up to $20,000 in Federal Student Loans", "*Pay up to $65,000 in Federal Student Loans"],
        links: [{ text: "Air Force education benefits", url: "https://www.airforce.com/pay-and-benefits/air-force-benefits" }]
      },
      {
        title: "AF COOL Program", subtitle: "Certifications and credentialing support.",
        content: "",
        bullets: ["AF COOL program", "Unlimited Certifications up to $4,500"],
        links: [
          { text: "AF COOL resources", url: "https://afvec.us.af.mil/afvec/af-cool/resources" },
          { text: "How to apply", url: "https://afvec.us.af.mil/afvec/af-cool/how-to-apply?ref=themerge" }
        ]
      }
    ]
  },
  recreation: {
    id: "recreation", title: "Recreation", description: "Fitness, sports, outdoor recreation, tickets, and time off.",
    letter: "R", icon: Dumbbell,
    items: [
      {
        title: "Physical Recreation", subtitle: "Sports, gym access, classes, and athlete programs.",
        content: "",
        bullets: ["Intramural Sports available", "Fitness/Gym Facilities available for FREE", "Free-to-Low cost Fitness classes", "World Class Athlete Program (WCAP)"],
        links: [{ text: "MWR and recreation", url: "https://www.militaryonesource.mil/recreation-travel-shopping/" }]
      },
      {
        title: "Base Recreation", subtitle: "Amenities, reduced-cost facilities, and equipment rentals.",
        content: "",
        bullets: ["Free-to-Low Cost Amenities available", "Reduced rate Recreation areas owned or leased by AF", "Quality Equipment Rentals at Low Cost"],
        links: [{ text: "Base recreation resources", url: "https://www.militaryonesource.mil/recreation-travel-shopping/" }]
      },
      {
        title: "Outdoor Recreation", subtitle: "Time away from work, adventure, and discounted experiences.",
        content: "",
        bullets: ["Average 40-45 hours work week", "30 days of paid time off (PTO) annually", "Extra Time Off"],
        links: [{ text: "Outdoor recreation resources", url: "https://www.militaryonesource.mil/recreation-travel-shopping/" }]
      },
      {
        title: "Information, Tickets and Travel", subtitle: "Discounted events, travel packages, and low-cost trips.",
        content: "",
        bullets: ["Low Cost Travel/Vacation Packages", "Discounted Event tickets"],
        links: [{ text: "Tickets and leisure resources", url: "https://www.militaryonesource.mil/recreation-travel-shopping/" }]
      },
      {
        title: "State and National Park Recreation", subtitle: "Park access and low-cost admission.",
        content: "",
        bullets: ["Free-to-Low Cost Park Admission", "Free-to-Low Cost Hunting and Fishing Licenses"],
        links: [{ text: "Park and outdoor resources", url: "https://www.militaryonesource.mil/recreation-travel-shopping/" }]
      }
    ]
  },
  satisfaction: {
    id: "satisfaction", title: "Satisfaction", description: "Recognition, service, pride, belonging, and teamwork.",
    letter: "S", icon: Heart,
    items: [
      {
        title: "Recognition", subtitle: "Awards, decorations, and pride in work.",
        content: "",
        bullets: ["Awards/Decorations", "Wear of the Uniform"],
        links: [{ text: "Air Force mission", url: "https://www.airforce.com/mission" }]
      },
      {
        title: "Service to Country", subtitle: "Patriotism, tradition, and humanitarian work.",
        content: "",
        bullets: ["Service to Country", "Pride/Patriotism", "Tradition", "Humanitarian work"],
        links: [{ text: "Why serve", url: "https://www.airforce.com/mission" }]
      },
      {
        title: "Belonging", subtitle: "Teamwork, making friends, and shared mission.",
        content: "",
        bullets: ["Belonging", "Teamwork", "Making New Friends"],
        links: [{ text: "Air Force lifestyle", url: "https://www.airforce.com/lifestyle" }]
      }
    ]
  },
  security: {
    id: "security", title: "Security", description: "Job stability, health care, dental, post-service, and hometown service.",
    letter: "S", icon: Shield,
    items: [
      {
        title: "Job Security", subtitle: "Stable employment and legal reemployment protections.",
        content: "",
        bullets: ["*4 or 6 year Commitment", "**6 year Commitment", "No Strikes or Layoffs", "Uniformed Services Employment and Reemployment Rights Act"],
        links: [
          { text: "Benefits overview", url: "https://www.airforce.com/pay-and-benefits" },
          { text: "USERRA", url: "https://www.dol.gov/agencies/vets/programs/userra" }
        ]
      },
      {
        title: "Health Care", subtitle: "TRICARE Prime and TRICARE Reserve Select.",
        content: "",
        bullets: ["TRICARE Prime", "TRICARE Reserve Select"],
        links: [
          { text: "TRICARE home", url: "https://tricare.mil/" },
          { text: "TRICARE Reserve Select", url: "https://tricare.mil/TRS" }
        ]
      },
      {
        title: "Dental Care", subtitle: "Active duty dental benefits and TRICARE Dental Program.",
        content: "",
        bullets: ["Dental care", "Active Duty Dental Program", "TRICARE Dental Program (TDP)"],
        links: [
          { text: "Dental care overview", url: "https://tricare.mil/CoveredServices/Dental" },
          { text: "TRICARE Dental Program", url: "https://tricare.mil/CoveredServices/Dental/TDP" }
        ]
      },
      {
        title: "Post Service Benefits", subtitle: "Retirement systems and transition tools.",
        content: "",
        bullets: ["Blended Retirement System", "Legacy Retirement (Prior Service Only)", "Boots to Business", "DOD SkillBridge program"],
        links: [
          { text: "Blended Retirement System", url: "https://militarypay.defense.gov/BlendedRetirement/" },
          { text: "SkillBridge", url: "https://skillbridge.osd.mil/" },
          { text: "Boots to Business", url: "https://www.sba.gov/sbo-learning-platform/boots-business" }
        ]
      },
      {
        title: "Hometown Service", subtitle: "Serve locally near home when available.",
        content: "",
        bullets: ["Hometown Service", "Serve Locally near Home"],
        links: [
          { text: "Air National Guard", url: "https://www.airforce.com/ways-to-serve/air-national-guard" },
          { text: "Air Force Reserve", url: "https://www.airforce.com/ways-to-serve/air-force-reserve" }
        ]
      }
    ]
  },
  support: {
    id: "support", title: "Support", description: "Family services, self-help, legal services, and life insurance.",
    letter: "S", icon: Users,
    items: [
      {
        title: "Family Services", subtitle: "Programs for children, parenting, EFMP, leave, and advocacy.",
        content: "",
        bullets: ["Child Development Centers", "Child & Youth Programs", "Child Care Aware of America", "Exceptional Family Member Program", "Military Parental Leave Program (MPLP)", "Family Advocacy Programs", "Adoption Assistance", "Military OneSource"],
        links: [
          { text: "Family readiness programs", url: "https://www.militaryonesource.mil/programs/military-family-readiness-programs/" },
          { text: "Child Care Aware military support", url: "https://www.childcareaware.org/fee-assistancerespite/military-families/" },
          { text: "Family-related benefits A-Z", url: "https://myairforcebenefits.us.af.mil/Benefit-Library/Federal-Benefits?type=A+to+Z" }
        ]
      },
      {
        title: "Self Help", subtitle: "Mental health, chaplain support, and financial advising.",
        content: "",
        bullets: ["Mental Health Services", "Chaplain Corps", "Financial Advising"],
        links: [
          { text: "Military OneSource", url: "https://www.militaryonesource.mil/" },
          { text: "Confidential counseling", url: "https://www.militaryonesource.mil/benefits/military-family-life-counseling-program/" }
        ]
      },
      {
        title: "Legal Services", subtitle: "SCRA-related help, assistance services, and naturalization support.",
        content: "",
        bullets: ["Servicemembers Civil Relief Act (SCRA)", "Legal Assistance Services", "Naturalization Through Military Service"],
        links: [
          { text: "Military OneSource legal", url: "https://www.militaryonesource.mil/financial-legal/legal/" },
          { text: "Naturalization through military service", url: "https://www.uscis.gov/military/naturalization-through-military-service" }
        ]
      },
      {
        title: "Servicemembers Group Life Insurance", subtitle: "SGLI and family protection support.",
        content: "",
        bullets: ["Servicemember's Group Life Insurance", "Up to $500,000 of coverage"],
        links: [
          { text: "SGLI details", url: "https://www.va.gov/life-insurance/options-eligibility/sgli/" },
          { text: "Family SGLI", url: "https://www.va.gov/life-insurance/options-eligibility/fsgli/" },
          { text: "Manage policy", url: "https://www.va.gov/life-insurance/manage-your-policy/" }
        ]
      }
    ]
  }
};

const categories = Object.values(benefitsData);

// Accordion Component
const AccordionItem = ({ item, isOpen, onToggle, accentColor, dark }) => (
  <div className={`border-b ${dark ? 'border-slate-700/50' : 'border-slate-200/80'}`} data-testid={`accordion-item-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
    <button
      onClick={onToggle}
      className={`w-full py-5 px-2 flex items-center justify-between text-left transition-colors rounded-lg ${dark ? 'hover:bg-white/5' : 'hover:bg-white/60'}`}
      data-testid={`accordion-trigger-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex-1 pr-4">
        <h4 className={`font-semibold text-lg ${dark ? 'text-slate-100' : 'text-slate-900'}`}>{item.title}</h4>
        <p className={`text-sm mt-1 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{item.subtitle}</p>
      </div>
      <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${accentColor} flex items-center justify-center transition-transform ${isOpen ? 'rotate-180' : ''}`}>
        <ChevronDown className="w-4 h-4 text-white" />
      </div>
    </button>
    {isOpen && (
      <div className="pb-6 px-2 animate-fadeIn" data-testid={`accordion-content-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
        {item.content && <p className={`mb-4 ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{item.content}</p>}
        {item.bullets.length > 0 && (
          <ul className="space-y-2 mb-5">
            {item.bullets.map((bullet, i) => (
              <li key={i} className={`flex items-start gap-3 ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                <Star className="w-4 h-4 text-amber-500 mt-0.5 shrink-0 fill-amber-500" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="flex flex-wrap gap-2">
          {item.links.map((link, i) => (
            <a key={i} href={link.url} target="_blank" rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${accentColor} text-white text-sm font-semibold rounded-full hover:shadow-lg hover:-translate-y-0.5 transition-all`}
              data-testid={`resource-link-${link.text.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {link.text}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
      </div>
    )}
  </div>
);

// Category Section Component
const CategorySection = ({ category, index, dark }) => {
  const [openItems, setOpenItems] = useState([0]);
  const Icon = category.icon;
  const style = dark ? sectionStylesDark[index % sectionStylesDark.length] : sectionStyles[index % sectionStyles.length];
  const accentColor = (dark ? sectionStylesDark : sectionStyles)[index % sectionStyles.length].accent;

  const toggleItem = (itemIndex) => {
    setOpenItems(prev => prev.includes(itemIndex) ? prev.filter(i => i !== itemIndex) : [...prev, itemIndex]);
  };

  return (
    <section id={category.id} className={`py-16 scroll-mt-20 ${style.bg}`} data-testid={`section-${category.id}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-8">
          <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${accentColor} flex items-center justify-center shadow-lg`}>
            <Icon className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className={`text-2xl sm:text-3xl font-bold tracking-tight ${dark ? 'text-slate-100' : 'text-slate-900'}`}>{category.title}</h2>
            <p className={`mt-1 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{category.description}</p>
          </div>
        </div>
        <div className={`backdrop-blur-sm rounded-2xl shadow-sm border overflow-hidden px-4 ${dark ? 'bg-white/5 border-white/10' : 'bg-white/70 border-white/80'}`}>
          {category.items.map((item, i) => (
            <AccordionItem key={i} item={item} isOpen={openItems.includes(i)} onToggle={() => toggleItem(i)} accentColor={accentColor} dark={dark} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Pay Calculator Component
const PayCalculator = () => {
  const [rank, setRank] = useState("E-4");
  const [years, setYears] = useState(2);
  const [result, setResult] = useState(null);
  const [ranks, setRanks] = useState({ enlisted: [], officers: [] });

  useEffect(() => {
    axios.get(`${API}/ranks`).then(res => setRanks(res.data)).catch(err => console.error(err));
  }, []);

  useEffect(() => {
    axios.post(`${API}/calculate-pay`, { rank, years_of_service: years })
      .then(res => setResult(res.data))
      .catch(err => console.error(err));
  }, [rank, years]);

  return (
    <section id="calculator" className="py-20 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 scroll-mt-20 relative overflow-hidden" data-testid="pay-calculator-section">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-red-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-red-500/20 to-blue-500/20 border border-white/10 text-white text-sm font-semibold mb-4">
            <Calculator className="w-4 h-4" />
            Pay Calculator
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Calculate Your Base Pay</h2>
          <p className="text-slate-400 mt-3 max-w-2xl mx-auto">Select your rank and years of service to see your estimated compensation.</p>
        </div>

        <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-8">
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">Select Rank</label>
              <select value={rank} onChange={e => setRank(e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:ring-2 focus:ring-red-500 focus:border-transparent"
                data-testid="rank-select"
              >
                <optgroup label="Enlisted">
                  {ranks.enlisted.map(r => <option key={r.rank} value={r.rank}>{r.rank} - {r.title}</option>)}
                </optgroup>
                <optgroup label="Officers">
                  {ranks.officers.map(r => <option key={r.rank} value={r.rank}>{r.rank} - {r.title}</option>)}
                </optgroup>
              </select>
            </div>
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">Years of Service</label>
              <select value={years} onChange={e => setYears(parseInt(e.target.value))}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:ring-2 focus:ring-red-500 focus:border-transparent"
                data-testid="years-select"
              >
                {[0, 2, 3, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26].map(y => (
                  <option key={y} value={y}>{y === 0 ? 'Less than 2 years' : `${y}+ years`}</option>
                ))}
              </select>
            </div>
          </div>

          {result && (
            <div className="bg-gradient-to-br from-white/10 to-white/5 rounded-xl p-6 border border-white/10" data-testid="pay-result">
              <div className="text-center mb-6">
                <p className="text-slate-400 text-sm mb-1">{result.rank_title}</p>
                <p className="text-slate-300">{years === 0 ? 'Less than 2' : `${years}+`} years of service</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="text-center p-6 bg-gradient-to-br from-red-500/20 to-red-600/10 rounded-xl border border-red-500/20">
                  <p className="text-slate-300 text-sm mb-2">Monthly Base Pay</p>
                  <p className="text-4xl font-bold text-red-400 font-mono" data-testid="monthly-pay">
                    ${result.monthly_base_pay.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-blue-500/20 to-blue-600/10 rounded-xl border border-blue-500/20">
                  <p className="text-slate-300 text-sm mb-2">Annual Base Pay</p>
                  <p className="text-4xl font-bold text-blue-400 font-mono" data-testid="annual-pay">
                    ${result.annual_base_pay.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
              <p className="text-slate-500 text-xs text-center mt-6">* Based on 2024 military pay tables. Actual pay may vary based on allowances (BAH, BAS) and special pay.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

// Videos data
const videosData = [
  { id: "jMxODcBeh5Y", title: "3 MUST KNOW Tips for BMT", desc: "JodywithaWhy shares three essential tips to succeed at Air Force Basic Military Training.", testId: "video-bmt-tips" },
  { id: "j8mCrAqy_vQ", title: "BMT Graduation Ceremony", desc: "Watch an official Air Force Basic Military Training graduation ceremony at Lackland AFB.", testId: "video-bmt-grad" },
  { id: "qLS7AbiFch8", title: "Make BMT a Breeze", desc: "JodywithaWhy on teamwork, attention to detail, and owning mistakes to thrive at Basic Training.", testId: "video-bmt-breeze" },
  { id: "jQ-96Wm4ehU", title: "Airman's Run at BMT", desc: "Experience the iconic 1.5-mile celebratory run that marks a major milestone in Basic Training.", testId: "video-bmt-run" },
  { id: "zRaQyVnqv4Y", title: "BMT Prep Tips", desc: "JodywithaWhy recommends the best ways to prepare for Basic Training including the Aim High app.", testId: "video-bmt-prep" },
  { id: "Z2wdnjPa-08", title: "Things You Don't Know About BMT", desc: "JodywithaWhy reveals insider knowledge about Air Force BMT that most people don't know.", testId: "video-bmt-secrets" },
];

// Main App
function App() {
  const [activeSection, setActiveSection] = useState('money');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('af-dark-mode');
    return saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem('af-dark-mode', darkMode);
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;
      for (let i = categories.length - 1; i >= 0; i--) {
        const section = document.getElementById(categories[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(categories[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Search filtering
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults(null);
      return;
    }
    const q = searchQuery.toLowerCase();
    const results = [];
    categories.forEach((cat, catIdx) => {
      const matchingItems = cat.items.filter(item =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q) ||
        item.bullets.some(b => b.toLowerCase().includes(q)) ||
        item.links.some(l => l.text.toLowerCase().includes(q))
      );
      if (matchingItems.length > 0) {
        results.push({ ...cat, items: matchingItems, originalIndex: catIdx });
      }
    });
    setSearchResults(results);
  }, [searchQuery]);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const dm = darkMode; // shorthand

  return (
    <div className={`min-h-screen transition-colors duration-300 ${dm ? 'bg-slate-950' : 'bg-gradient-to-b from-blue-50 to-white'}`} data-testid="app-container">
      {/* Hero */}
      <header className="relative min-h-[620px] flex items-center overflow-hidden" data-testid="hero-section">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${IMG_F22}')` }} />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/80 via-slate-900/70 to-red-950/60"></div>
        <div className="absolute bottom-0 left-0 right-0 h-1.5" style={{ background: 'linear-gradient(90deg, #BF0A30 0%, #BF0A30 33%, #FFFFFF 33%, #FFFFFF 66%, #002868 66%, #002868 100%)' }}></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-amber-400/40 bg-amber-500/15 text-amber-300 text-sm font-bold mb-6 animate-float">
                <Plane className="w-4 h-4" />
                Full MATTERSSS Resource Hub
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
                Air Force Benefits
                <br />
                <span className="bg-gradient-to-r from-red-400 via-white to-blue-400 bg-clip-text text-transparent">Official Links</span>
              </h1>
              <p className="text-slate-300 text-lg mt-6 max-w-xl leading-relaxed">
                Where a benefit really needs follow-up or requirement info, there are direct official links built in.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <button onClick={() => scrollTo('money')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-red-600 to-red-500 text-white font-bold rounded-full hover:shadow-xl hover:shadow-red-500/30 hover:-translate-y-0.5 transition-all"
                  data-testid="start-exploring-btn"
                >
                  Start Exploring
                </button>
                <button onClick={() => scrollTo('calculator')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 backdrop-blur border border-white/25 text-white font-bold rounded-full hover:bg-white/20 transition-all"
                  data-testid="pay-calculator-btn"
                >
                  <Calculator className="w-5 h-5" />
                  Pay Calculator
                </button>
              </div>
            </div>

            {/* Recruiter Card */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-2xl" data-testid="recruiter-card">
              <h3 className="text-xl font-bold text-white mb-4">Contact Your Recruiter</h3>
              <p className="text-slate-300 text-sm mb-6">
                Use this page during events, briefings, school visits, or follow-up conversations.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-red-500/20 to-red-600/10 border border-red-500/20 rounded-xl p-4">
                  <p className="text-red-300 text-sm font-bold mb-2">Recruiter</p>
                  <p className="text-white font-medium">SrA Efrain Cruz</p>
                </div>
                <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 border border-blue-500/20 rounded-xl p-4">
                  <p className="text-blue-300 text-sm font-bold mb-2">Email</p>
                  <a href="mailto:Efrain.cruz_torres@us.af.mil"
                    className="text-white font-medium hover:text-amber-300 transition-colors text-sm break-all"
                    data-testid="recruiter-email"
                  >
                    Efrain.cruz_torres@us.af.mil
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Aircraft Photo Strip */}
      <div className="grid grid-cols-3 gap-0" data-testid="aircraft-strip">
        <div className="h-48 overflow-hidden relative group">
          <img src={IMG_B2} alt="B-2 Spirit Stealth Bomber" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
            <p className="text-white text-sm font-bold">B-2 Spirit</p>
          </div>
        </div>
        <div className="h-48 overflow-hidden relative group">
          <img src={IMG_A10} alt="A-10 Thunderbolt II Warthog" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
            <p className="text-white text-sm font-bold">A-10 Thunderbolt II</p>
          </div>
        </div>
        <div className="h-48 overflow-hidden relative group">
          <img src={IMG_F22} alt="F-22 Raptor" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
            <p className="text-white text-sm font-bold">F-22 Raptor</p>
          </div>
        </div>
      </div>

      {/* Sticky Nav */}
      <nav className={`sticky top-0 z-50 backdrop-blur-lg border-b shadow-sm transition-colors duration-300 ${dm ? 'bg-slate-900/95 border-slate-700' : 'bg-white/90 border-slate-200'}`} data-testid="sticky-nav">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 py-3 overflow-x-auto scrollbar-hide">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              const s = sectionStyles[i % sectionStyles.length];
              return (
                <button key={cat.id} onClick={() => scrollTo(cat.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                    activeSection === cat.id
                      ? `bg-gradient-to-r ${s.accent} text-white shadow-md`
                      : dm ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                  data-testid={`nav-chip-${cat.id}`}
                >
                  <Icon className="w-4 h-4" />
                  {cat.title}
                </button>
              );
            })}
            <button onClick={() => scrollTo('calculator')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${dm ? 'bg-blue-700 text-white hover:bg-blue-600' : 'bg-gradient-to-r from-slate-800 to-slate-900 text-white'} hover:shadow-md`}
              data-testid="nav-chip-calculator"
            >
              <Calculator className="w-4 h-4" />
              Calculator
            </button>
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!dm)}
              className={`ml-auto inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                dm ? 'bg-amber-500/20 text-amber-400 hover:bg-amber-500/30' : 'bg-slate-800 text-amber-300 hover:bg-slate-700'
              }`}
              data-testid="dark-mode-toggle"
            >
              {dm ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              {dm ? 'Light' : 'Dark'}
            </button>
          </div>
        </div>
      </nav>

      {/* Note */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className={`rounded-2xl p-6 print-note transition-colors duration-300 ${dm ? 'bg-slate-800/50 border border-slate-700 text-slate-300' : 'bg-gradient-to-r from-blue-50 to-red-50 border border-blue-200/50 text-slate-700'}`} data-testid="note-section">
          <p className="text-sm leading-relaxed">
            Some items on your chart are broad quality-of-life or culture benefits, so those sections are explained in plain language and linked only where an official info page really helps.
            Component-specific items such as TRICARE Reserve Select, drill pay, and some dental options may depend on whether the person is Active Duty, Guard, or Reserve.
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 no-print" data-testid="search-print-bar">
        <div className="relative">
          <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${dm ? 'text-slate-500' : 'text-slate-400'}`} />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search benefits... (e.g. TRICARE, GI Bill, BAH, tuition)"
            className={`w-full pl-12 pr-10 py-3.5 rounded-xl shadow-sm transition-colors duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              dm ? 'bg-slate-800 border border-slate-700 text-slate-100 placeholder:text-slate-500' : 'bg-white border border-slate-200 text-slate-800 placeholder:text-slate-400'
            }`}
            data-testid="search-input"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')}
              className={`absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${dm ? 'bg-slate-700 hover:bg-slate-600' : 'bg-slate-100 hover:bg-slate-200'}`}
              data-testid="search-clear-btn"
            >
              <X className={`w-4 h-4 ${dm ? 'text-slate-400' : 'text-slate-500'}`} />
            </button>
          )}
        </div>
        {searchResults !== null && (
          <p className={`mt-3 text-sm ${dm ? 'text-slate-400' : 'text-slate-500'}`} data-testid="search-result-count">
            {searchResults.length === 0
              ? `No benefits found for "${searchQuery}"`
              : `Found ${searchResults.reduce((sum, r) => sum + r.items.length, 0)} benefit(s) in ${searchResults.length} category(ies)`
            }
          </p>
        )}
      </div>

      {/* Benefit Sections */}
      {searchResults !== null ? (
        searchResults.length > 0 ? (
          searchResults.map((cat) => (
            <CategorySection key={cat.id} category={cat} index={cat.originalIndex} dark={dm} />
          ))
        ) : (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center no-print" data-testid="no-results">
            <Search className={`w-12 h-12 mx-auto mb-4 ${dm ? 'text-slate-600' : 'text-slate-300'}`} />
            <h3 className={`text-xl font-bold ${dm ? 'text-slate-300' : 'text-slate-700'}`}>No matching benefits</h3>
            <p className={`mt-2 ${dm ? 'text-slate-500' : 'text-slate-500'}`}>Try a different search term like "pay", "health", "education", or "GI Bill"</p>
          </div>
        )
      ) : (
        categories.map((category, index) => (
          <CategorySection key={category.id} category={category} index={index} dark={dm} />
        ))
      )}

      {/* Pay Calculator */}
      <PayCalculator />

      {/* Videos Section */}
      <section className={`py-20 transition-colors duration-300 ${dm ? 'bg-slate-900' : 'bg-gradient-to-br from-amber-50 via-white to-sky-50'}`} data-testid="videos-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold mb-4 ${dm ? 'bg-blue-500/20 text-blue-300' : 'bg-gradient-to-r from-red-100 to-blue-100 text-blue-800'}`}>
              <Play className="w-4 h-4" />
              Helpful Videos
            </div>
            <h2 className={`text-2xl sm:text-3xl font-bold tracking-tight ${dm ? 'text-slate-100' : 'text-slate-900'}`}>Watch & Learn</h2>
            <p className={`mt-2 max-w-2xl mx-auto ${dm ? 'text-slate-400' : 'text-slate-500'}`}>BMT preparation tips from JodywithaWhy, official graduation footage, and everything you need to know about Basic Training.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videosData.map(video => (
              <div key={video.id} className={`rounded-2xl shadow-lg overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all ${dm ? 'bg-slate-800 border border-slate-700' : 'bg-white'}`} data-testid={video.testId}>
                <div className="aspect-video">
                  <iframe className="w-full h-full" src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen
                  ></iframe>
                </div>
                <div className="p-5">
                  <h3 className={`font-bold ${dm ? 'text-slate-100' : 'text-slate-900'}`}>{video.title}</h3>
                  <p className={`text-sm mt-2 ${dm ? 'text-slate-400' : 'text-slate-500'}`}>{video.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <a href="https://www.youtube.com/c/jodywithawhy" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-red-600 to-red-500 text-white font-bold rounded-full hover:shadow-xl hover:shadow-red-500/30 hover:-translate-y-0.5 transition-all"
              data-testid="youtube-jody-link"
            >
              <Play className="w-5 h-5" />
              JodywithaWhy Channel
              <ExternalLink className="w-4 h-4" />
            </a>
            <a href="https://www.youtube.com/@USAirForceRecruiting" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-blue-700 to-blue-600 text-white font-bold rounded-full hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all"
              data-testid="youtube-channel-link"
            >
              <Play className="w-5 h-5" />
              Official AF Recruiting
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative overflow-hidden" data-testid="footer">
        <div className="h-1.5" style={{ background: 'linear-gradient(90deg, #BF0A30 0%, #BF0A30 33%, #FFFFFF 33%, #FFFFFF 66%, #002868 66%, #002868 100%)' }}></div>
        <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white py-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-slate-400">
              Built for SrA Cruz. This version adds the rest of the benefits from your MATTERSSS chart and keeps official follow-up links where they are most useful.
            </p>
            <div className="flex justify-center gap-6 mt-6">
              <a href="mailto:Efrain.cruz_torres@us.af.mil" className="text-slate-400 hover:text-red-400 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
