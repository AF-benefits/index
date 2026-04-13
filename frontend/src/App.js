import { useState, useEffect } from "react";
import "@/App.css";
import axios from "axios";
import {
  DollarSign, TrendingUp, Gift, ChevronUp, Plane, MapPin,
  GraduationCap, Dumbbell, Heart, Shield, Users, Calculator,
  Mail, Phone, ExternalLink, Briefcase, Medal, Globe,
  BookOpen, Award, Home, Scale, ChevronDown, Play
} from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// MATTERSSS Benefits Data
const benefitsData = {
  money: {
    id: "money",
    title: "Money",
    description: "Monthly income, pay growth, and membership perks.",
    letter: "M",
    color: "bg-emerald-500",
    icon: DollarSign,
    items: [
      {
        title: "Monthly Income",
        subtitle: "Base pay, BAH, BAS, and drill pay from your chart.",
        content: "This is the \"what do I actually make?\" section. It combines core pay with tax-advantaged allowances and, for some components, drill income.",
        bullets: ["Base Pay", "Basic Allowance for Housing (BAH)", "Basic Allowance for Subsistence (BAS)", "Drill Pay"],
        links: [
          { text: "Air Force pay and benefits", url: "https://www.airforce.com/pay-and-benefits/air-force-benefits" },
          { text: "Pay calculator", url: "https://www.airforce.com/pay-and-benefits/pay-calculator" },
          { text: "Guard and Reserve pay info", url: "https://www.airforce.com/pay-and-benefits/air-national-guard-benefits" }
        ]
      },
      {
        title: "Pay Increases",
        subtitle: "Annual increases, promotion increases, and time in service growth.",
        content: "This section helps explain that Air Force compensation can grow in multiple ways over time instead of staying flat.",
        bullets: ["Annual Cost of Living Increase", "Promotion Increase", "Time in Service Increase"],
        links: [
          { text: "Current enlisted pay", url: "https://www.airforce.com/pay-and-benefits/air-force-benefits" },
          { text: "Estimate earnings", url: "https://www.airforce.com/pay-and-benefits/pay-calculator" }
        ]
      },
      {
        title: "Membership Perks",
        subtitle: "Home loans, exchange, commissary, discounts, and clothing-related value.",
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
    id: "advancement",
    title: "Advancement",
    description: "Promotion tiers, scholarships, and enlisted commissioning paths.",
    letter: "A",
    color: "bg-violet-500",
    icon: TrendingUp,
    items: [
      {
        title: "Promotions",
        subtitle: "Airman, NCO, and SNCO growth stages from your chart.",
        content: "These tiers show how Airmen move from learning the job to leading people and then to leading at a higher organizational level.",
        bullets: ["Airman Tier", "Non Commissioned Officer (NCO) Tier", "Senior Non Commissioned Officer (SNCO) Tier"],
        links: [
          { text: "Enlisted path", url: "https://www.airforce.com/how-to-join/process/enlisted" },
          { text: "Career options", url: "https://www.airforce.com/careers" }
        ]
      },
      {
        title: "Scholarships and Development Programs",
        subtitle: "LEAD, SOAR, NECP, and EMDP2 from your chart.",
        content: "These programs show that outstanding enlisted Airmen can compete for bigger academic and professional opportunities.",
        bullets: ["Leaders Encouraging Airmen Development (LEAD)", "Scholarships for Outstanding Airmen to ROTC (SOAR)", "Nurse Enlisted Commissioning Program (NECP)", "Enlisted to Medical Degree Preparatory Program (EMDP2)"],
        links: [
          { text: "AFROTC information", url: "https://www.airuniversity.af.edu/Holm-Center/AFROTC/" },
          { text: "Air Force Academy admissions", url: "https://www.academyadmissions.com/" },
          { text: "MyAirForceBenefits A–Z", url: "https://myairforcebenefits.us.af.mil/Benefit-Library/Federal-Benefits?type=A+to+Z" }
        ]
      },
      {
        title: "Enlisted Commissioning Programs",
        subtitle: "Routes from enlisted service toward an officer future.",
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
    id: "travel",
    title: "Travel",
    description: "PCS, TDY, travel expenses, and Space-A opportunities.",
    letter: "T",
    color: "bg-sky-500",
    icon: Globe,
    items: [
      {
        title: "Permanent Change of Station",
        subtitle: "Bases in the U.S. and overseas plus relocation support.",
        content: "",
        bullets: ["Permanent Change of Duty Station", "Bases in the U.S. and Overseas", "Authorized Relocation Expenses Paid by the USAF"],
        links: [
          { text: "PCS and moving help", url: "https://www.militaryonesource.mil/moving-pcs/" },
          { text: "Moving personal property", url: "https://www.militaryonesource.mil/moving-pcs/moving-personal-property/" },
          { text: "Air Force lifestyle", url: "https://www.airforce.com/lifestyle" }
        ]
      },
      {
        title: "Temporary Duty and Work Travel",
        subtitle: "TDY, travel expenses, and working outside the office.",
        content: "",
        bullets: ["Temporary Duty (TDY)", "Authorized Travel Expenses Paid by AF", "Opportunity to Work and Learn Outside the Office"],
        links: [
          { text: "Travel and lifestyle", url: "https://www.airforce.com/lifestyle" },
          { text: "Travel and move planning", url: "https://www.militaryonesource.mil/moving-pcs/plan-to-move/" }
        ]
      },
      {
        title: "Space Available Travel",
        subtitle: "Low-cost flights and travel flexibility perks.",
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
    id: "training",
    title: "Training",
    description: "Basic Military Training, technical training, and upgrade training.",
    letter: "T",
    color: "bg-rose-500",
    icon: Medal,
    items: [
      {
        title: "Basic Military Training",
        subtitle: "Foundation, discipline, confidence, and college credit value.",
        content: "",
        bullets: ["Earn 4 Semester Hours toward an AAS Degree", "Provides Foundation for AF", "Instills Independence, Discipline, and Confidence"],
        links: [
          { text: "BMT overview", url: "https://www.airforce.com/training/military-training/bmt/overview" },
          { text: "BMT preparation", url: "https://www.airforce.com/training/military-training/bmt/preparation" }
        ]
      },
      {
        title: "Technical Training",
        subtitle: "Career-field instruction and transferable skill development.",
        content: "",
        bullets: ["Similar to Vo-Tech schools but FREE", "Applicable College Credits", "Offers over 120+ Career Options"],
        links: [
          { text: "Training overview", url: "https://www.airforce.com/training" },
          { text: "Career fields", url: "https://www.airforce.com/careers" }
        ]
      },
      {
        title: "Upgrade Training",
        subtitle: "OJT, career requirements, and continued growth in the field.",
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
    id: "education",
    title: "Education",
    description: "Air University, tuition assistance, professional development, GI Bill options, and AF COOL.",
    letter: "E",
    color: "bg-fuchsia-500",
    icon: GraduationCap,
    items: [
      {
        title: "Air University and CCAF",
        subtitle: "Academic structure, CCAF, and college foundation.",
        content: "",
        bullets: ["Air University", "Community College of the Air Force (CCAF)", "Accredited by the Southern Association of Colleges & Schools", "Most careers award Associate of Applied Science Degree"],
        links: [
          { text: "Air University", url: "https://www.airuniversity.af.edu/" },
          { text: "CCAF overview", url: "https://www.airuniversity.af.edu/Barnes/CCAF/" }
        ]
      },
      {
        title: "Tuition Assistance Program",
        subtitle: "Annual tuition support while serving.",
        content: "",
        bullets: ["Annual Tuition Assistance of max $4500 (ADAF/Reserve)", "ANG State determines Tuition"],
        links: [
          { text: "Military Tuition Assistance", url: "https://myairforcebenefits.us.af.mil/Benefit-Library/Federal-Benefits/Military-Tuition-Assistance-%28MilTA%29" }
        ]
      },
      {
        title: "Professional Development",
        subtitle: "PME and professional growth beyond the classroom.",
        content: "",
        bullets: ["Professional Development", "Professional Military Education (PME)"],
        links: [
          { text: "Professional military education", url: "https://www.airuniversity.af.edu/" }
        ]
      },
      {
        title: "CLEP and DSST",
        subtitle: "Test out of college courses at no cost in many cases.",
        content: "",
        bullets: ["Test out of College Course at NO cost"],
        links: [
          { text: "CLEP exams", url: "https://clep.collegeboard.org/" },
          { text: "DSST exams", url: "https://getcollegecredit.com/" }
        ]
      },
      {
        title: "MGIB",
        subtitle: "Montgomery GI Bill educational support.",
        content: "",
        bullets: ["MGIB (AD-Chapter 30) / (SR-Chapter 1606)", "36 mos of financial assistance for educational pursuits", "Can be used at a variety of institutions"],
        links: [
          { text: "VA education benefits", url: "https://www.va.gov/education/" },
          { text: "About the GI Bill", url: "https://www.va.gov/education/about-gi-bill-benefits/" }
        ]
      },
      {
        title: "Post 9/11 GI Bill",
        subtitle: "Education, housing, books, and possible transferability.",
        content: "",
        bullets: ["Post 9/11 GI Bill Chapter 33", "36 mos of financial assistance for educational pursuits", "Monthly Housing Allowance", "Money for books and supplies", "Money to help move from a rural area to school", "May be transferred to spouse and child(ren)"],
        links: [
          { text: "GI Bill eligibility", url: "https://www.va.gov/education/eligibility/" },
          { text: "Post 9/11 GI Bill", url: "https://www.va.gov/education/about-gi-bill-benefits/post-9-11/" }
        ]
      },
      {
        title: "College Loan Repayment Program",
        subtitle: "Potential student loan repayment help for eligible applicants.",
        content: "",
        bullets: ["College Loan Repayment Program", "*Pay up to $20,000 in Federal Student Loans", "*Pay up to $65,000 in Federal Student Loans"],
        links: [
          { text: "Air Force education benefits", url: "https://www.airforce.com/pay-and-benefits/air-force-benefits" }
        ]
      },
      {
        title: "AF COOL Program",
        subtitle: "Certifications and credentialing support.",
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
    id: "recreation",
    title: "Recreation",
    description: "Fitness, sports, outdoor recreation, equipment rentals, tickets, and time off.",
    letter: "R",
    color: "bg-slate-500",
    icon: Dumbbell,
    items: [
      {
        title: "Physical Recreation",
        subtitle: "Sports, gym access, classes, and athlete programs.",
        content: "",
        bullets: ["Intramural Sports available", "Fitness/Gym Facilities available for FREE", "Free-to-Low cost Fitness classes", "World Class Athlete Program (WCAP)"],
        links: [
          { text: "MWR and recreation", url: "https://www.militaryonesource.mil/recreation-travel-shopping/" }
        ]
      },
      {
        title: "Base Recreation",
        subtitle: "Amenities, reduced-cost facilities, and equipment rentals.",
        content: "",
        bullets: ["Free-to-Low Cost Amenities available", "Reduced rate Recreation areas owned or leased by AF", "Quality Equipment Rentals at Low Cost"],
        links: [
          { text: "Base recreation resources", url: "https://www.militaryonesource.mil/recreation-travel-shopping/" }
        ]
      },
      {
        title: "Outdoor Recreation",
        subtitle: "Time away from work, adventure, and discounted experiences.",
        content: "",
        bullets: ["Average 40-45 hours work week", "30 days of paid time off (PTO) annually", "Extra Time Off"],
        links: [
          { text: "Outdoor recreation resources", url: "https://www.militaryonesource.mil/recreation-travel-shopping/" }
        ]
      },
      {
        title: "Information, Tickets and Travel",
        subtitle: "Discounted events, travel packages, and low-cost trips.",
        content: "",
        bullets: ["Low Cost Travel/Vacation Packages", "Discounted Event tickets"],
        links: [
          { text: "Tickets and leisure resources", url: "https://www.militaryonesource.mil/recreation-travel-shopping/" }
        ]
      },
      {
        title: "State and National Park Recreation",
        subtitle: "Park access and low-cost admission opportunities.",
        content: "",
        bullets: ["Free-to-Low Cost Park Admission", "Free-to-Low Cost Hunting and Fishing Licenses"],
        links: [
          { text: "Park and outdoor resources", url: "https://www.militaryonesource.mil/recreation-travel-shopping/" }
        ]
      }
    ]
  },
  satisfaction: {
    id: "satisfaction",
    title: "Satisfaction",
    description: "Recognition, service, pride, belonging, teamwork, and meaning.",
    letter: "S",
    color: "bg-amber-500",
    icon: Heart,
    items: [
      {
        title: "Recognition",
        subtitle: "Awards, decorations, and pride in work.",
        content: "",
        bullets: ["Awards/Decorations", "Wear of the Uniform"],
        links: [
          { text: "Air Force mission", url: "https://www.airforce.com/mission" }
        ]
      },
      {
        title: "Service to Country",
        subtitle: "Patriotism, tradition, and humanitarian work.",
        content: "",
        bullets: ["Service to Country", "Pride/Patriotism", "Tradition", "Humanitarian work"],
        links: [
          { text: "Why serve", url: "https://www.airforce.com/mission" }
        ]
      },
      {
        title: "Belonging",
        subtitle: "Teamwork, making friends, and shared mission.",
        content: "",
        bullets: ["Belonging", "Teamwork", "Making New Friends"],
        links: [
          { text: "Air Force lifestyle", url: "https://www.airforce.com/lifestyle" }
        ]
      }
    ]
  },
  security: {
    id: "security",
    title: "Security",
    description: "Job stability, health care, dental care, post-service benefits, and hometown service.",
    letter: "S",
    color: "bg-cyan-500",
    icon: Shield,
    items: [
      {
        title: "Job Security",
        subtitle: "Stable employment and legal reemployment protections.",
        content: "",
        bullets: ["*4 or 6 year Commitment", "**6 year Commitment", "No Strikes or Layoffs", "Uniformed Services Employment and Reemployment Rights Act"],
        links: [
          { text: "Benefits overview", url: "https://www.airforce.com/pay-and-benefits" },
          { text: "USERRA", url: "https://www.dol.gov/agencies/vets/programs/userra" }
        ]
      },
      {
        title: "Health Care",
        subtitle: "TRICARE Prime and TRICARE Reserve Select.",
        content: "",
        bullets: ["TRICARE Prime", "TRICARE Reserve Select"],
        links: [
          { text: "TRICARE home", url: "https://tricare.mil/" },
          { text: "TRICARE Reserve Select", url: "https://tricare.mil/TRS" }
        ]
      },
      {
        title: "Dental Care",
        subtitle: "Active duty dental benefits and TRICARE Dental Program.",
        content: "",
        bullets: ["Dental care", "Active Duty Dental Program", "TRICARE Dental Program (TDP)"],
        links: [
          { text: "Dental care overview", url: "https://tricare.mil/CoveredServices/Dental" },
          { text: "TRICARE Dental Program", url: "https://tricare.mil/CoveredServices/Dental/TDP" }
        ]
      },
      {
        title: "Post Service Benefits",
        subtitle: "Retirement systems and transition tools.",
        content: "",
        bullets: ["Blended Retirement System", "Legacy Retirement (Prior Service Only)", "Boots to Business", "DOD SkillBridge program"],
        links: [
          { text: "Blended Retirement System", url: "https://militarypay.defense.gov/BlendedRetirement/" },
          { text: "SkillBridge", url: "https://skillbridge.osd.mil/" },
          { text: "Boots to Business", url: "https://www.sba.gov/sbo-learning-platform/boots-business" }
        ]
      },
      {
        title: "Hometown Service",
        subtitle: "Serve locally near home when available.",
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
    id: "support",
    title: "Support",
    description: "Family services, self-help, legal services, and life insurance support.",
    letter: "S",
    color: "bg-green-500",
    icon: Users,
    items: [
      {
        title: "Family Services",
        subtitle: "Programs for children, parenting, EFMP, leave, and advocacy.",
        content: "",
        bullets: ["Child Development Centers", "Child & Youth Programs", "Child Care Aware of America", "Exceptional Family Member Program", "Military Parental Leave Program (MPLP)", "Family Advocacy Programs", "Adoption Assistance", "Military OneSource"],
        links: [
          { text: "Family readiness programs", url: "https://www.militaryonesource.mil/programs/military-family-readiness-programs/" },
          { text: "Child Care Aware military support", url: "https://www.childcareaware.org/fee-assistancerespite/military-families/" },
          { text: "Family-related benefits A–Z", url: "https://myairforcebenefits.us.af.mil/Benefit-Library/Federal-Benefits?type=A+to+Z" }
        ]
      },
      {
        title: "Self Help",
        subtitle: "Mental health, chaplain support, and financial advising.",
        content: "",
        bullets: ["Mental Health Services", "Chaplain Corps", "Financial Advising"],
        links: [
          { text: "Military OneSource", url: "https://www.militaryonesource.mil/" },
          { text: "Confidential counseling", url: "https://www.militaryonesource.mil/benefits/military-family-life-counseling-program/" }
        ]
      },
      {
        title: "Legal Services",
        subtitle: "SCRA-related help, assistance services, and naturalization support.",
        content: "",
        bullets: ["Servicemembers Civil Relief Act (SCRA)", "Legal Assistance Services", "Naturalization Through Military Service"],
        links: [
          { text: "Military OneSource legal", url: "https://www.militaryonesource.mil/financial-legal/legal/" },
          { text: "Naturalization through military service", url: "https://www.uscis.gov/military/naturalization-through-military-service" }
        ]
      },
      {
        title: "Servicemembers Group Life Insurance",
        subtitle: "SGLI and family protection support.",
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
const AccordionItem = ({ item, isOpen, onToggle }) => {
  return (
    <div className="border-b border-slate-200" data-testid={`accordion-item-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
      <button
        onClick={onToggle}
        className="w-full py-5 px-1 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
        data-testid={`accordion-trigger-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
      >
        <div className="flex-1 pr-4">
          <h4 className="font-semibold text-slate-900 text-lg">{item.title}</h4>
          <p className="text-slate-500 text-sm mt-1">{item.subtitle}</p>
        </div>
        <div className={`w-8 h-8 rounded-md bg-slate-100 flex items-center justify-center transition-transform ${isOpen ? 'rotate-180' : ''}`}>
          <ChevronDown className="w-5 h-5 text-slate-600" />
        </div>
      </button>
      
      {isOpen && (
        <div className="pb-6 px-1 animate-fadeIn" data-testid={`accordion-content-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
          {item.content && <p className="text-slate-600 mb-4">{item.content}</p>}
          
          {item.bullets.length > 0 && (
            <ul className="space-y-2 mb-5">
              {item.bullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 shrink-0"></span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}
          
          <div className="flex flex-wrap gap-2">
            {item.links.map((link, i) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-800 text-white text-sm font-semibold rounded hover:bg-slate-900 transition-colors"
                data-testid={`resource-link-${link.text.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {link.text}
                <ExternalLink className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Category Section Component
const CategorySection = ({ category, index }) => {
  const [openItems, setOpenItems] = useState([0]); // First item open by default
  const Icon = category.icon;
  
  const toggleItem = (itemIndex) => {
    setOpenItems(prev => 
      prev.includes(itemIndex) 
        ? prev.filter(i => i !== itemIndex)
        : [...prev, itemIndex]
    );
  };
  
  return (
    <section
      id={category.id}
      className={`py-16 scroll-mt-20 ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}
      data-testid={`section-${category.id}`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-8">
          <div className={`w-14 h-14 rounded-xl ${category.color} flex items-center justify-center shadow-lg`}>
            <span className="text-white font-bold text-2xl">{category.letter}</span>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">{category.title}</h2>
            <p className="text-slate-500 mt-1">{category.description}</p>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          {category.items.map((item, i) => (
            <AccordionItem
              key={i}
              item={item}
              isOpen={openItems.includes(i)}
              onToggle={() => toggleItem(i)}
            />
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
  const [loading, setLoading] = useState(false);
  const [ranks, setRanks] = useState({ enlisted: [], officers: [] });

  useEffect(() => {
    // Fetch available ranks
    axios.get(`${API}/ranks`).then(res => {
      setRanks(res.data);
    }).catch(err => console.error(err));
  }, []);

  useEffect(() => {
    calculatePay();
  }, [rank, years]);

  const calculatePay = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API}/calculate-pay`, {
        rank,
        years_of_service: years
      });
      setResult(response.data);
    } catch (error) {
      console.error("Error calculating pay:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="calculator" className="py-20 bg-slate-900 scroll-mt-20" data-testid="pay-calculator-section">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/20 text-blue-300 text-sm font-semibold mb-4">
            <Calculator className="w-4 h-4" />
            Pay Calculator
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Calculate Your Base Pay</h2>
          <p className="text-slate-400 mt-3 max-w-2xl mx-auto">
            Select your rank and years of service to see your estimated monthly and annual base pay.
          </p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur rounded-2xl border border-slate-700 p-8">
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">Select Rank</label>
              <select
                value={rank}
                onChange={(e) => setRank(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                data-testid="rank-select"
              >
                <optgroup label="Enlisted">
                  {ranks.enlisted.map(r => (
                    <option key={r.rank} value={r.rank}>{r.rank} - {r.title}</option>
                  ))}
                </optgroup>
                <optgroup label="Officers">
                  {ranks.officers.map(r => (
                    <option key={r.rank} value={r.rank}>{r.rank} - {r.title}</option>
                  ))}
                </optgroup>
              </select>
            </div>
            
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">Years of Service</label>
              <select
                value={years}
                onChange={(e) => setYears(parseInt(e.target.value))}
                className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                data-testid="years-select"
              >
                {[0, 2, 3, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26].map(y => (
                  <option key={y} value={y}>{y === 0 ? 'Less than 2 years' : `${y}+ years`}</option>
                ))}
              </select>
            </div>
          </div>

          {result && (
            <div className="bg-slate-900 rounded-xl p-6 border border-slate-700" data-testid="pay-result">
              <div className="text-center mb-6">
                <p className="text-slate-400 text-sm mb-1">{result.rank_title}</p>
                <p className="text-slate-300">{years === 0 ? 'Less than 2' : `${years}+`} years of service</p>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="text-center p-6 bg-slate-800 rounded-xl">
                  <p className="text-slate-400 text-sm mb-2">Monthly Base Pay</p>
                  <p className="text-4xl font-bold text-green-400 font-mono" data-testid="monthly-pay">
                    ${result.monthly_base_pay.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                </div>
                <div className="text-center p-6 bg-slate-800 rounded-xl">
                  <p className="text-slate-400 text-sm mb-2">Annual Base Pay</p>
                  <p className="text-4xl font-bold text-blue-400 font-mono" data-testid="annual-pay">
                    ${result.annual_base_pay.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
              
              <p className="text-slate-500 text-xs text-center mt-6">
                * Based on 2024 military pay tables. Actual pay may vary based on allowances (BAH, BAS) and special pay.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

// Main App Component
function App() {
  const [activeSection, setActiveSection] = useState('money');

  useEffect(() => {
    const handleScroll = () => {
      const sections = categories.map(c => document.getElementById(c.id));
      const scrollPosition = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(categories[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white" data-testid="app-container">
      {/* Hero Section */}
      <header className="relative min-h-[600px] flex items-center overflow-hidden" data-testid="hero-section">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1756024241621-2a2579f71bbe?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTZ8MHwxfHNlYXJjaHwyfHxmaWdodGVyJTIwamV0JTIwZmx5aW5nJTIwaW4lMjBza3l8ZW58MHx8fHwxNzc2MTA3MTMyfDA&ixlib=rb-4.1.0&q=85')`
          }}
        />
        <div className="absolute inset-0 bg-slate-900/75"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-300 text-sm font-bold mb-6">
                <Plane className="w-4 h-4" />
                Full MATTERSSS Resource Hub
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
                Air Force Benefits<br />
                <span className="text-blue-400">Official Links</span>
              </h1>
              
              <p className="text-slate-300 text-lg mt-6 max-w-xl leading-relaxed">
                Where a benefit really needs follow-up or requirement info, there are direct official links built in.
              </p>
              
              <div className="flex flex-wrap gap-4 mt-8">
                <button
                  onClick={() => scrollToSection('money')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-400 text-slate-900 font-bold rounded-md hover:from-amber-400 hover:to-amber-300 transition-all shadow-lg"
                  data-testid="start-exploring-btn"
                >
                  Start Exploring
                </button>
                <button
                  onClick={() => scrollToSection('calculator')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur border border-white/20 text-white font-bold rounded-md hover:bg-white/20 transition-all"
                  data-testid="pay-calculator-btn"
                >
                  <Calculator className="w-5 h-5" />
                  Pay Calculator
                </button>
              </div>
            </div>
            
            {/* Recruiter Card */}
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8" data-testid="recruiter-card">
              <h3 className="text-xl font-bold text-white mb-4">Contact Your Recruiter</h3>
              <p className="text-slate-300 text-sm mb-6">
                Use this page during events, briefings, school visits, or follow-up conversations. Open a benefit, read the summary, then tap an official link for more details.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white/10 rounded-xl p-4">
                  <p className="text-amber-400 text-sm font-bold mb-2">Recruiter</p>
                  <p className="text-white font-medium">SrA Efrain Cruz</p>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <p className="text-amber-400 text-sm font-bold mb-2">Email</p>
                  <a 
                    href="mailto:Efrain.cruz_torres@us.af.mil" 
                    className="text-white font-medium hover:text-blue-300 transition-colors text-sm break-all"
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

      {/* Sticky Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm" data-testid="sticky-nav">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 py-3 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => scrollToSection(cat.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    activeSection === cat.id
                      ? 'bg-blue-800 text-white shadow-md'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                  data-testid={`nav-chip-${cat.id}`}
                >
                  <Icon className="w-4 h-4" />
                  {cat.title}
                </button>
              );
            })}
            <button
              onClick={() => scrollToSection('calculator')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all bg-slate-900 text-white hover:bg-slate-800`}
              data-testid="nav-chip-calculator"
            >
              <Calculator className="w-4 h-4" />
              Calculator
            </button>
          </div>
        </div>
      </nav>

      {/* Note Section */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-slate-700" data-testid="note-section">
          <p className="text-sm leading-relaxed">
            Some items on your chart are broad quality-of-life or culture benefits, so those sections are explained in plain language and linked only where an official info page really helps.
            Component-specific items such as TRICARE Reserve Select, drill pay, and some dental options may depend on whether the person is Active Duty, Guard, or Reserve.
          </p>
        </div>
      </div>

      {/* Benefit Sections */}
      {categories.map((category, index) => (
        <CategorySection key={category.id} category={category} index={index} />
      ))}

      {/* Pay Calculator */}
      <PayCalculator />

      {/* Helpful Videos Section */}
      <section className="py-20 bg-slate-50" data-testid="videos-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-semibold mb-4">
              <Play className="w-4 h-4" />
              Helpful Videos
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Watch & Learn</h2>
            <p className="text-slate-500 mt-2 max-w-2xl mx-auto">Get a firsthand look at Basic Military Training and learn what to expect when joining the Air Force.</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {/* BMT Graduation Video */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden" data-testid="video-bmt-overview">
              <div className="aspect-video">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/j8mCrAqy_vQ"
                  title="Air Force BMT Graduation Ceremony"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-slate-900">BMT Graduation Ceremony</h3>
                <p className="text-slate-500 text-sm mt-2">Watch an official Air Force Basic Military Training graduation ceremony at Lackland AFB.</p>
              </div>
            </div>

            {/* Airman's Run Video */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden" data-testid="video-day-in-life">
              <div className="aspect-video">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/jQ-96Wm4ehU"
                  title="BMT Airman's Run"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-slate-900">Airman's Run at BMT</h3>
                <p className="text-slate-500 text-sm mt-2">Experience the iconic 1.5-mile celebratory run that marks a major milestone in Basic Training.</p>
              </div>
            </div>

            {/* Coin Ceremony Video */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden" data-testid="video-why-join">
              <div className="aspect-video">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/YDa73XJSXcU"
                  title="Airman's Coin Ceremony"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-slate-900">Airman's Coin Ceremony</h3>
                <p className="text-slate-500 text-sm mt-2">The ceremony that officially transitions trainees to Airmen in the United States Air Force.</p>
              </div>
            </div>

            {/* Another Graduation Video */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden" data-testid="video-careers">
              <div className="aspect-video">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/W3FlUwB0zSw"
                  title="BMT Graduation"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-slate-900">BMT Graduation Parade</h3>
                <p className="text-slate-500 text-sm mt-2">Over 600 Airmen march in this graduation parade ceremony at Joint Base San Antonio-Lackland.</p>
              </div>
            </div>
          </div>

          {/* Additional Resources */}
          <div className="mt-12 text-center">
            <a 
              href="https://www.youtube.com/@USAirForceRecruiting" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors"
              data-testid="youtube-channel-link"
            >
              <Play className="w-5 h-5" />
              Visit Official Air Force YouTube Channel
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12" data-testid="footer">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-400">
            Built for SrA Cruz. This version adds the rest of the benefits from your MATTERSSS chart and keeps official follow-up links where they are most useful.
          </p>
          <div className="flex justify-center gap-6 mt-6">
            <a href="mailto:Efrain.cruz_torres@us.af.mil" className="text-slate-400 hover:text-white transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
