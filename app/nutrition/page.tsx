import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reticle from "@/components/Reticle";
import Image from "next/image";
import Link from "next/link";

export default function NutritionPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary-container selection:text-[#001f27]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative h-[921px] flex items-center overflow-hidden bg-surface-container-lowest">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYycGw4tmckT6bGgg0ath8jQVyuh0Ux03d8C-SkAOp-Hhx3vhnRJG21ceR2P7Uyf2TlvyQjvGYSq2p0hUqI9RFHm2JDVZ8AKM5FD5s4L9UHdSaXFU2OtkAQnGo8UgyonMSmMCfVnPo4tpl688fR3CL534_Rnwc6hxmV8G92Jn4oCwnOLeU98l9GMScRMTTvvZ6Q13y5UzYxJ-xDmZFMtvp2CgrvmU3l1UwEzcLp3n_ICE_Am-W01Fb-4zjv-sGGy92mzQ_A4QK2kkA" 
              alt="Nutrition Hero"
              fill
              priority
              className="object-cover grayscale opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
          </div>
          <div className="container mx-auto px-8 relative z-10 w-full max-w-screen-2xl">
            <div className="max-w-4xl">
              <div className="inline-block py-1 px-3 border border-primary-container/30 bg-primary-container/5 text-primary-container font-headline text-sm tracking-widest uppercase mb-6">
                Professional Grade Nutrition
              </div>
              <h1 className="text-hero font-headline font-bold tracking-tighter text-white mb-8 leading-[0.9] uppercase">
                PRECISION FUELING <br/>FOR <span className="text-primary-container italic">ELITE</span> PERFORMANCE
              </h1>
              <p className="text-xl text-on-surface-variant max-w-xl mb-10 leading-relaxed font-light">
                Scientific dietary protocols engineered for the high-performance Indian biology. We integrate nutritional excellence with precision biometric data to redefine your physiological limits.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link 
                  href="/join"
                  className="bg-primary-container text-[#001f27] px-10 py-4 font-headline font-bold uppercase tracking-widest flex items-center gap-3 active:scale-95 transition-all text-sm"
                >
                  CONSULT A SPECIALIST <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* The 3 Pillars */}
        <section className="section-p bg-surface-low hud-grid">
           <div className="container mx-auto px-8 max-w-screen-2xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-1">
              {pillars.map((pillar, idx) => (
                <div key={idx} className="bg-surface-high p-8 md:p-12 ghost-border relative group overflow-hidden transition-all hover:bg-surface-highest">
                  <Reticle position="tl" className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="text-primary-container mb-10">
                    <span className="material-symbols-outlined text-5xl md:text-6xl group-hover:scale-110 transition-transform">{pillar.icon}</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-headline font-bold text-white mb-4 uppercase italic tracking-tight">{pillar.title}</h3>
                  <p className="text-on-surface-variant text-sm md:text-base leading-relaxed uppercase font-light">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Protocol Grid */}
        <section className="section-p bg-background">
          <div className="container-custom px-4 md:px-12 mx-auto max-w-screen-2xl">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 md:mb-24 gap-8">
              <div>
                <h2 className="text-h2 font-headline font-bold text-white uppercase tracking-tighter mb-4 leading-none italic">
                  OPERATIONAL<br />DIETS
                </h2>
                <p className="text-outline uppercase tracking-[0.3em] font-bold text-[10px] md:text-xs">
                  Subcontinent Optimized Systems
                </p>
              </div>
              <div className="flex gap-4">
                <button className="bg-surface-high px-6 py-3 text-[10px] text-white font-bold uppercase tracking-widest border border-outline/10 hover:border-primary-container transition-all">All_Protocols</button>
                <button className="bg-surface-high px-6 py-3 text-[10px] text-outline font-bold uppercase tracking-widest border border-outline/10 hover:border-primary-container transition-all">My_Deployment</button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {protocols.map((protocol, idx) => (
                <div key={idx} className="bg-surface-low ghost-border flex flex-col lg:flex-row group overflow-hidden h-full">
                  <div className="lg:w-2/5 relative min-h-[300px] lg:min-h-0 overflow-hidden">
                    <Image
                      src={protocol.image}
                      alt={protocol.title}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors"></div>
                  </div>
                  <div className="lg:w-3/5 p-8 md:p-12 flex flex-col justify-between bg-surface-high">
                    <div>
                      <div className="flex justify-between items-start mb-6">
                        <span className={`text-[10px] font-bold tracking-[0.4em] uppercase ${protocol.tagColor}`}>
                          Protocol_{idx + 1}
                        </span>
                        <span className="material-symbols-outlined text-outline opacity-20 text-3xl">nutrition</span>
                      </div>
                      <h3 className="text-3xl font-headline font-bold text-white mb-6 uppercase italic tracking-tighter">
                        {protocol.title}
                      </h3>
                      <p className="text-on-surface-variant text-sm md:text-base mb-10 leading-relaxed uppercase font-light">
                        {protocol.desc}
                      </p>
                      <ul className="space-y-4 mb-12">
                        {protocol.macros.map((macro, i) => (
                          <li key={i} className="flex justify-between items-center border-b border-outline/5 pb-2">
                            <span className="text-[10px] text-outline uppercase tracking-widest">{macro.label}</span>
                            <span className="text-white font-headline font-bold text-sm tracking-tighter italic">{macro.value}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button className="w-full bg-primary-container text-[#001f27] py-4 font-headline font-black uppercase tracking-[0.2em] text-xs hover:bg-primary transition-all glow-primary">
                      DEPLOY PROTOCOL
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="section-p bg-surface-low border-t border-outline/10">
           <div className="container-custom px-4 md:px-12 mx-auto max-w-screen-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <h2 className="text-h2 font-headline font-bold text-white uppercase tracking-tighter mb-10 italic">
                  THE SCIENCE OF <br /><span className="text-primary-container">BIO-FUELING</span>
                </h2>
                <div className="space-y-10 group">
                  {scienceSteps.map((step, idx) => (
                    <div key={idx} className="flex gap-8 items-start relative overflow-hidden">
                       <span className="text-4xl md:text-5xl font-headline font-black text-outline/10 italic select-none">
                        0{idx + 1}
                      </span>
                      <div>
                        <h4 className="text-xl md:text-2xl font-headline font-bold text-white uppercase mb-3 italic tracking-tight">{step.title}</h4>
                        <p className="text-sm md:text-base text-on-surface-variant leading-relaxed uppercase font-light max-w-md">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative glass-panel p-8 md:p-12 ghost-border">
                 <Reticle position="br" className="border-primary-container" />
                 <h4 className="text-xl font-headline font-black text-white uppercase mb-8 tracking-[0.4em]">Nutritional_Intel</h4>
                 <div className="space-y-8">
                    <div className="flex justify-between items-center bg-surface-lowest p-6 border-l-4 border-primary-container">
                       <span className="text-xs text-outline uppercase tracking-widest">Hydration_Target</span>
                       <span className="text-xl font-headline font-bold text-primary-container italic">4.5L / DAY</span>
                    </div>
                    <div className="flex justify-between items-center bg-surface-lowest p-6 border-l-4 border-secondary-container">
                       <span className="text-xs text-outline uppercase tracking-widest">Sodium_Intake</span>
                       <span className="text-xl font-headline font-bold text-secondary-container italic">CONTROLLED</span>
                    </div>
                    <div className="flex justify-between items-center bg-surface-lowest p-6 border-l-4 border-tertiary-container">
                       <span className="text-xs text-outline uppercase tracking-widest">Sleep_Anabolism</span>
                       <span className="text-xl font-headline font-bold text-tertiary-container italic">8.5 HRS</span>
                    </div>
                 </div>
                 <div className="mt-12 text-center">
                    <p className="text-[10px] text-outline uppercase tracking-[0.5em] animate-pulse">Scanning_Bio_Metrics...</p>
                 </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

const pillars = [
  { icon: "biotech", title: "PRECISION MACROS", desc: "Scientific ratio of proteins, fats, and carbohydrates tailored to your current deployment goal—Hypertophy, Cutting, or Tactical Endurance." },
  { icon: "vital_signs", title: "MICRONUTRIENT OPS", desc: "Focus on essential vitamins and minerals for CNS recovery and hormonal optimization using whole Indian superfoods." },
  { icon: "shutter_speed", title: "TIMING PROTOCOLS", desc: "Strategic nutrient partitioning around manual labor sessions to maximize insulin sensitivity and muscle protein synthesis." }
];

const protocols = [
  { 
    title: "SATTVIC HYPERTROPHY", 
    desc: "Optimized for vegetarian athletes using high-density plant proteins and fermented dairy systems.", 
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCbW0xJ4yxero-0s9n1P-KYqsSrxsDj9M3pmS3gD9fBgyExTK1OQoEvD8ueHSMih0dY6g_NitURLKRuJoRRJJq346Yzxw3rg8igxiaQl_DB77NOgExlRiF_-uOMmHAiedcDWZkp56ZcBMp1-g_Fgp2kK7Oezn_o7RVzmQGh24FiUZJWs9EVOp3TJ03s780QP__DGh_s-Y0pFwtWzExNgRzRzmkLF6tz6gxbrJYZwkTS2lDD8xWMRYscqkboXhuIb-smMHJQriRHgzj2",
    tagColor: "text-primary-container",
    macros: [
      { label: "PROTEIN", value: "180G" },
      { label: "CARBS", value: "350G" },
      { label: "FATS", value: "70G" }
    ]
  },
  { 
    title: "WARRIOR CUT", 
    desc: "Aggressive fat oxidation while preserving lean mass via ketogenic-adjacent Indian poultry protocols.", 
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCa7pBn7p0JowCy3IZ2Ixj2ZaqcI9k8u-eFo6gYmROtdNhcEwYhJw3Y9vx2l-NwhSMQil9n6qY1NVOJgxvy0WvTs2ezay3xQ0lO2RMbvholtSvdEq6xBHAfmxnsCbSOgQXCYz9PbDcuOXFPYYm0KA6kA3Vt7wwuSzvxc6pO3dvjDlDbK_5y-IUB_cXjtGySkFCuRFBO9vZDJf0lZHJp_2uqPZriZfSjjX_S8yTQmpHUgzo0bcdErfTOm6jVy9wskZXtx4E7amrXcpJ8",
    tagColor: "text-secondary-container",
    macros: [
      { label: "PROTEIN", value: "220G" },
      { label: "CARBS", value: "100G" },
      { label: "FATS", value: "90G" }
    ]
  }
];

const scienceSteps = [
  { title: "Caloric Calculus", desc: "Determining your exact maintenance energy requirements based on total daily energy expenditure." },
  { title: "Metabolic Flexibility", desc: "Training your body to efficiently switch between fuels—glycogen and subcutaneous adipose tissue." },
  { title: "Insulin Optimization", desc: "Using carbohydrate timing tactical windows to drive nutrients directly into the musculoskeletal system." }
];
