import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reticle from "@/components/Reticle";
import Image from "next/image";

export default function MembershipPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary-container selection:text-[#001f27]">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative h-[921px] flex items-center overflow-hidden bg-background">
          <div className="absolute inset-0 z-0">
             <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtd4FBOyd05ZnEhhyYB2LddZzOswQXIjjnVop8eNcFe4C48EyJFRWtCxcP9dXsV8opbilxILwC3llfn4Gh2e0Vu1MqPkaIHIJ-SQkEw8tqm07psJ2do1TD7rIctkLYnSDJ48gVXpQBOx8gPfKdf78fJS5I8bvhoXMOXAH5QtMQhFJz8HXFbwiMtFHR_X5cfJ1JJOEB30TyifD77iGbOnY3JSPjSYfGtv6vQUD9CbujwSe6UHxVuZTGbwat62Z2Yavqy3oB0-Ry8I6S"
              alt="Gym Background"
              fill
              priority
              className="object-cover grayscale opacity-40 contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
          </div>
          <div className="container mx-auto px-8 relative z-10 w-full max-w-screen-2xl">
            <div className="max-w-3xl">
              <div className="flex items-center gap-4 mb-4">
                <span className="h-px w-10 bg-primary-container"></span>
                <span className="text-primary-container font-headline tracking-[0.5em] uppercase text-sm font-bold">Protocol: Enlistment</span>
              </div>
              <h1 className="text-hero font-headline font-bold text-white uppercase tracking-tighter leading-none mb-8">
                SELECT YOUR <span className="text-primary-container">TRAINING TIER</span>
              </h1>
              <p className="text-xl text-on-surface-variant font-light max-w-xl leading-relaxed">
                Choose the commitment level that matches your goals. Join India’s most exclusive high-performance regime and begin your tactical transformation.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Grid */}
        <section className="section-p bg-background hud-grid">
           <div className="container mx-auto px-8 mx-auto max-w-screen-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-1">
                {tiers.map((tier, idx) => (
                  <div
                    key={idx}
                    className={`relative group p-8 md:p-12 transition-all duration-500 border border-outline/10 overflow-hidden ${
                      tier.featured
                        ? 'bg-surface-high lg:scale-105 z-20 border-primary-container shadow-[0_0_60px_rgba(0,212,255,0.05)]'
                        : 'bg-surface-low hover:bg-surface-high'
                    }`}
                  >
                    {tier.featured && (
                      <div className="absolute top-0 right-0 bg-primary-container text-[#001f27] px-6 py-2 text-[10px] font-black tracking-[0.2em] uppercase italic">
                        RECOMMENDED_TRACK
                      </div>
                    )}
                    
                    <div className="mb-12 mt-4">
                      <h3 className="font-headline text-2xl md:text-4xl font-black mb-2 uppercase italic tracking-tighter text-white">{tier.name}</h3>
                      <div className={`${tier.priceColor} text-4xl md:text-6xl font-black font-headline italic tracking-tighter`}>
                         {tier.price}<span className="text-sm md:text-base font-normal text-outline tracking-normal ml-2">/MONTH</span>
                      </div>
                    </div>

                    <ul className="space-y-6 mb-16 font-light text-sm md:text-base leading-relaxed">
                      {tier.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-4 uppercase tracking-wide text-on-surface-variant group-hover:text-white transition-colors">
                          <span className={`material-symbols-outlined text-xl ${tier.iconColor}`}>
                            {tier.icon}
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      className={`w-full py-5 font-headline font-black tracking-[0.3em] transition-all text-xs md:text-sm uppercase ${
                        tier.featured
                          ? 'bg-primary-container text-[#001f27] hover:bg-primary glow-primary'
                          : `ghost-border text-white hover:bg-white hover:text-background`
                      }`}
                    >
                      {tier.buttonText}
                    </button>
                    
                    <Reticle position="tl" className={`opacity-0 group-hover:opacity-100 transition-opacity ${tier.featured ? 'opacity-100 border-primary-container' : 'border-outline/40'}`} />
                    <Reticle position="br" className={`opacity-0 group-hover:opacity-100 transition-opacity ${tier.featured ? 'opacity-100 border-primary-container' : 'border-outline/40'}`} />
                  </div>
                ))}
              </div>
           </div>
        </section>

        {/* Secure Transaction Info */}
        <section className="section-p bg-surface-low border-y border-outline/5 overflow-hidden">
          <div className="container-custom px-4 md:px-12 mx-auto max-w-screen-2xl">
            <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 glass-panel p-10 md:p-16 ghost-border relative">
               <Reticle position="tl" className="border-primary-container/30" />
               <Reticle position="br" className="border-primary-container/30" />
              <div className="text-center lg:text-left">
                <h2 className="font-headline text-2xl md:text-4xl font-bold mb-4 uppercase tracking-tighter italic text-white">SECURE_ENLISTMENT</h2>
                <p className="text-on-surface-variant max-w-sm font-body text-xs md:text-base uppercase font-light leading-relaxed tracking-wide">Universal Payment Interface enabled for instant deployment of your training credentials.</p>
              </div>
              <div className="flex flex-wrap justify-center gap-10 md:gap-12 items-center opacity-40 grayscale group hover:opacity-100 hover:grayscale-0 transition-all duration-700">
                 <div className="flex flex-col items-center gap-3">
                   <span className="material-symbols-outlined text-4xl md:text-6xl text-primary-container">payments</span>
                   <span className="text-[10px] tracking-[0.5em] font-bold font-headline uppercase">UPI</span>
                 </div>
                 <div className="h-10 w-[1px] bg-outline/20 hidden sm:block"></div>
                 <div className="flex flex-col items-center gap-3">
                   <span className="material-symbols-outlined text-4xl md:text-6xl text-primary-container">account_balance</span>
                   <span className="text-[10px] tracking-[0.5em] font-bold font-headline uppercase">GPAY</span>
                 </div>
                 <div className="h-10 w-[1px] bg-outline/20 hidden sm:block"></div>
                 <div className="flex flex-col items-center gap-3">
                   <span className="material-symbols-outlined text-4xl md:text-6xl text-primary-container">wallet</span>
                   <span className="text-[10px] tracking-[0.5em] font-bold font-headline uppercase">PHONEPE</span>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Features */}
        <section className="section-p bg-background">
          <div className="container-custom px-4 md:px-12 mx-auto max-w-screen-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
              {featuresList.map((feature, idx) => (
                <div key={idx} className="p-8 bg-surface-low border-b-2 border-primary-container/10 group hover:bg-surface-high transition-all ghost-border">
                  <span className="material-symbols-outlined text-primary-container mb-6 block group-hover:scale-110 transition-transform italic" style={{ fontSize: '3.5rem' }}>
                    {feature.icon}
                  </span>
                  <h4 className="font-headline font-bold text-xl md:text-2xl mb-4 uppercase italic tracking-tighter text-white">{feature.title}</h4>
                  <p className="text-sm md:text-base text-on-surface-variant leading-relaxed font-light uppercase tracking-wide">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

const tiers = [
  {
    name: "CADET",
    price: "₹999",
    priceColor: "text-white",
    features: ["Standard Equipment Access", "Locker Deployment", "Community Tactical Events", "Digital Stat Tracking"],
    icon: "verified",
    iconColor: "text-outline",
    buttonText: "ENLIST_CADET",
    featured: false,
  },
  {
    name: "COMMANDO",
    price: "₹1999",
    priceColor: "text-primary-container",
    features: ["All-Access Facility Usage", "Priority Entry Windows", "1 Specialized Workshop/MO", "Guest Deployment Passes (x2)", "Performance Lab Access"],
    icon: "verified",
    iconColor: "text-primary-container",
    buttonText: "ENLIST_COMMANDO",
    featured: true,
  },
  {
    name: "WARRIOR",
    price: "₹2999",
    priceColor: "text-primary-container/80",
    features: ["Elite All-Access Pass", "Monthly Biometric Audit", "Recovery Lounge Access", "24/7 Digital Commander", "Custom Fuel Protocols"],
    icon: "star",
    iconColor: "text-primary-container",
    buttonText: "UPGRADE_TO_WARRIOR",
    featured: false,
  },
];

const featuresList = [
  { icon: "precision_manufacturing", title: "MACHINE PRECISION", desc: "Biokinetic equipment calibrated for maximum resistance profiles and musculoskeletal safety." },
  { icon: "monitoring", title: "DATA METRICS", desc: "Every session is logged via our integrated HUD, providing visual proof of your biological evolution." },
  { icon: "fitness_center", title: "ELITE ARMORY", desc: "Competition-grade barbells, calibrated plates, and specialized power systems for serious operators." },
  { icon: "physical_therapy", title: "RECOVERY PODS", desc: "Cryotherapy and sauna protocols engineered for rapid tissue regeneration and CNS downtime." },
];
