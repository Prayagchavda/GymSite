import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reticle from "@/components/Reticle";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary-container selection:text-on-primary-fixed">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative h-[80vh] md:h-[921px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              className="object-cover grayscale opacity-40"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCl9IflDjcvcVfb13I-21sJvtsl-jE60I8cDybbbF7MOT5t7wZpx5LPMIqg8V7EjhVAQHSKxKghQkhqaH3oigGS5IyP7LY57_VKrUsjF2UVuLcy0Tr1wWpH1iaipIe3m1XGs55OcyoNxh9CIkf-TfvWqDO4n0jBATISathuVxPY7SpbuY5Q3q6pYe31qXOeUp7QhB42Vb_zMMCBp2puE7R4gtex8wqYY_pk0p-uoneHlIZFECjo4dCBYq-0XS26VgEoO1P044Xu8L8f"
              alt="Cinematic dark gym"
              fill
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
          </div>
          <div className="container mx-auto px-8 relative z-10 w-full max-w-screen-2xl">
            <div className="max-w-3xl">
              <h1 className="text-5xl md:text-8xl font-headline font-bold text-white leading-[0.9] tracking-tighter uppercase mb-6">
                FORGE YOUR <span className="text-primary-container">ULTIMATE WEAPON</span>
              </h1>
              <p className="text-lg md:text-xl text-on-surface-variant mb-10 max-w-xl font-body leading-relaxed">
                This is not a gym. It is the <span className="text-white font-bold">Digital Armory</span> where discipline meets precision. Transform your physiology through elite-level mechanical stress.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link 
                  href="/join"
                  className="bg-primary-container text-[#001f27] px-10 py-4 font-headline font-bold uppercase tracking-widest transition-all hover:bg-primary glow-primary text-sm"
                >
                  JOIN THE ARMORY
                </Link>
                <button className="ghost-border bg-transparent text-white px-10 py-4 font-headline font-bold uppercase tracking-widest hover:bg-white/5 transition-all text-sm">
                  EXPLORE FACILITIES
                </button>
              </div>
            </div>
          </div>
          <div className="absolute bottom-12 right-12 hidden lg:block w-32 h-32">
             <Reticle position="br" label="SYSTEM_READY" className="border-primary-container" />
          </div>
        </section>

        {/* Performance Metrics */}
        <section className="section-p bg-surface-low hud-grid">
          <div className="container mx-auto px-8 max-w-screen-2xl">
            <div className="mb-16 md:mb-20">
              <h2 className="text-h2 font-headline font-bold text-white uppercase tracking-tighter mb-4">
                ELITE STRENGTH BENCHMARKS
              </h2>
              <div className="w-24 h-1.5 bg-primary-container"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-1">
              {metrics.map((metric, idx) => (
                <div key={idx} className="bg-surface-high p-8 md:p-10 ghost-border power-glow transition-all relative group overflow-hidden">
                  <Reticle position="tl" className="border-outline/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex justify-between items-start mb-12 relative z-10">
                    <span className="text-primary-container font-headline text-5xl md:text-6xl font-black italic">
                      0{idx + 1}
                    </span>
                    <span className="material-symbols-outlined text-outline text-3xl md:text-4xl">
                      {metric.icon}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-headline font-bold text-white mb-3 uppercase tracking-tight">
                    {metric.title}
                  </h3>
                  <p className="text-on-surface-variant mb-8 text-[10px] md:text-xs uppercase tracking-[0.2em]">
                    Base Tier: {metric.tier}
                  </p>
                  <div className="h-1 bg-surface-highest w-full mb-3">
                    <div className="h-full bg-primary-container transition-all duration-1000" style={{ width: metric.progress }}></div>
                  </div>
                  <p className="text-[10px] text-outline uppercase tracking-widest">
                    Squad Average: {metric.average}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Indian Diet Protocols */}
        <section className="section-p bg-background">
          <div className="container-custom px-4 md:px-8 max-w-screen-2xl mx-auto">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 md:mb-24 gap-8">
              <div>
                <h2 className="text-h2 font-headline font-bold text-white uppercase tracking-tighter mb-4 leading-none">
                  TACTICAL<br />FUELING
                </h2>
                <p className="text-outline uppercase tracking-widest max-w-md text-xs md:text-sm">
                  Engineered nutrition optimized for the Indian subcontinent's physiology and palate.
                </p>
              </div>
              <div className="text-primary-container font-headline text-xl md:text-2xl font-bold uppercase tracking-[0.3em]">
                DIET_V4.0
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {dietProtocols.map((protocol, idx) => (
                <div key={idx} className={`bg-surface-high ghost-border group overflow-hidden border-l-4 ${protocol.borderColor} transition-all hover:-translate-y-2`}>
                  <div className="h-64 md:h-72 relative overflow-hidden">
                    <Image
                      className="object-cover grayscale group-hover:scale-105 transition-all duration-700 group-hover:grayscale-0"
                      src={protocol.image}
                      alt={protocol.title}
                      fill
                    />
                    <div className={`absolute inset-0 ${protocol.overlayColor} group-hover:bg-transparent transition-colors`}></div>
                  </div>
                  <div className="p-8 md:p-10">
                    <h3 className="text-2xl md:text-3xl font-headline font-bold text-white mb-4 uppercase italic">
                      {protocol.title}
                    </h3>
                    <p className="text-on-surface-variant text-sm md:text-base mb-8 leading-relaxed uppercase">
                      {protocol.description}
                    </p>
                    <ul className="space-y-3 mb-10">
                      {protocol.highlights.map((h, i) => (
                        <li key={i} className="flex items-center text-[10px] md:text-xs text-outline uppercase tracking-[0.2em]">
                          <span className={`w-2 h-0.5 ${protocol.bulletColor} mr-4`}></span>
                          {h}
                        </li>
                      ))}
                    </ul>
                    <button className="w-full py-4 bg-surface-highest font-headline font-bold text-white text-sm tracking-[0.2em] uppercase hover:bg-primary-container hover:text-[#001f27] transition-all">
                      ACCESS PROTOCOL
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tactical Commanders */}
        <section className="section-p bg-surface-low border-y border-outline/10">
          <div className="container-custom px-4 md:px-8 max-w-screen-2xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
              <div className="lg:col-span-5">
                <h2 className="text-h1 font-headline font-bold text-white uppercase tracking-tighter leading-[0.85] mb-8">
                  TACTICAL<br /><span className="text-primary-container italic">COMMANDERS</span>
                </h2>
                <p className="text-on-surface-variant mb-12 font-body text-base md:text-lg uppercase leading-relaxed">
                  Our instructors are veterans of physical culture. They do not motivate—they command results through precision programming.
                </p>
                <div className="flex gap-6">
                  <button className="p-4 border border-outline/30 hover:bg-primary-container hover:text-[#001f27] transition-all group">
                    <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">chevron_left</span>
                  </button>
                  <button className="p-4 border border-outline/30 hover:bg-primary-container hover:text-[#001f27] transition-all group">
                    <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">chevron_right</span>
                  </button>
                </div>
              </div>
              <div className="lg:col-span-7 flex flex-col sm:flex-row gap-6">
                {commanders.map((commander, idx) => (
                  <div key={idx} className="flex-1 glass-panel p-1.5 ghost-border group">
                    <div className="relative h-80 md:h-96 overflow-hidden mb-6">
                      <Image
                        className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                        src={commander.image}
                        alt={commander.name}
                        fill
                      />
                    </div>
                    <div className="px-6 pb-8 text-center sm:text-left">
                      <h4 className="font-headline font-bold text-white text-2xl md:text-3xl uppercase italic mb-1">
                        {commander.name}
                      </h4>
                      <p className={`${commander.tagColor} text-xs font-headline font-bold uppercase tracking-[0.3em] mb-6`}>
                        {commander.role}
                      </p>
                      <p className="text-outline text-xs md:text-sm uppercase leading-relaxed font-body">
                        {commander.bio}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Warrior Logs */}
        <section className="section-p bg-background">
          <div className="container-custom px-4 md:px-8 max-w-screen-2xl mx-auto">
            <h2 className="text-h2 font-headline font-bold text-white uppercase tracking-tighter mb-16 md:mb-24 text-center">
              WARRIOR LOGS: <span className="text-primary-container italic">FIELD RESULTS</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
              {logs.map((log, idx) => (
                <div key={idx} className="bg-surface-high p-8 md:p-12 flex flex-col lg:flex-row gap-10 items-center ghost-border relative">
                  <Reticle position="br" className="opacity-10" />
                  <div className="flex-shrink-0 w-48 h-48 md:w-56 md:h-56 relative border border-outline/20">
                    <Image 
                      className="object-cover grayscale" 
                      src={log.image} 
                      alt={log.name} 
                      fill
                    />
                  </div>
                  <div className="text-center lg:text-left">
                    <div className="text-tertiary-container font-headline text-xs font-bold uppercase tracking-[0.4em] mb-4">
                      COMMUNITY_INTEL
                    </div>
                    <h4 className="text-3xl md:text-4xl font-headline font-bold text-white uppercase mb-6 italic">{log.name}</h4>
                    <p className="text-on-surface-variant italic font-body text-sm md:text-base mb-8 uppercase leading-relaxed">"{log.quote}"</p>
                    <div className="flex justify-center lg:justify-start gap-8">
                      {log.stats.map((stat, i) => (
                        <div key={i} className="text-center lg:text-left">
                          <p className="text-outline text-[10px] uppercase tracking-widest mb-1">{stat.label}</p>
                          <p className="text-white font-headline font-bold text-xl md:text-2xl italic">{stat.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gym Finder */}
        <section className="section-p bg-surface-high relative overflow-hidden">
          <div className="container-custom px-4 md:px-8 max-w-screen-2xl mx-auto relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="text-center lg:text-left">
                <h2 className="text-h2 font-headline font-bold text-white uppercase tracking-tighter mb-8 leading-none">
                  LOCATE YOUR <br /><span className="text-primary-container italic">NEAREST ARMORY</span>
                </h2>
                <p className="text-on-surface-variant mb-12 max-w-md mx-auto lg:mx-0 text-base md:text-lg uppercase leading-relaxed">
                  Our physical facilities are strategically located in key operational hubs across India. Find your deployment point.
                </p>
                <div className="space-y-4">
                  {locations.map((loc, idx) => (
                    <div key={idx} className="flex items-center justify-between p-6 md:p-8 bg-surface-container-lowest ghost-border hover:bg-surface-low transition-all cursor-pointer group">
                      <div className="flex items-center gap-6">
                        <span className="material-symbols-outlined text-primary-container text-3xl group-hover:scale-110 transition-transform">location_on</span>
                        <div className="text-left">
                          <h5 className="text-white font-headline font-bold uppercase text-lg italic">{loc.name}</h5>
                          <p className="text-outline text-[10px] md:text-xs uppercase tracking-widest">Operational: {loc.hours}</p>
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-outline text-xl group-hover:translate-x-2 transition-transform">arrow_forward_ios</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="h-[400px] md:h-[600px] bg-surface-container-lowest ghost-border relative overflow-hidden group">
                <Image
                  className="object-cover opacity-20 grayscale transition-all duration-1000 group-hover:opacity-40"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeJhDkcRYvJI1cv9K58UqWvHbuB-K9AhFUDEXjyaTdukLUGxzgB2WfUz85kJ0-GSwDQ-eri49lPzmMPHLRgrIiD7047YplZZzH-E76pV2dnp6acwgWhDftUFfH9U2wjrL6GBhpmqHqVlFVFPPLvLIoYwP13bbO-ujYpbD3Jp-lEhsdHqVuLP2YWVKufoH49NI-NKNE4eVOMWdfKJxEj4kFs9HWPDdjlm1lsDM9mP1fhW9eJucvHcROoIwpxeOb1XsBL8Kq4Acx9L0Z"
                  alt="Deployment Map"
                  fill
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-6 h-6 bg-primary-container animate-pulse rounded-full shadow-[0_0_30px_rgba(0,212,255,0.8)] relative z-10"></div>
                  <div className="absolute w-4 h-4 bg-primary-container rounded-full translate-x-32 -translate-y-20 animate-pulse delay-75"></div>
                  <div className="absolute w-4 h-4 bg-primary-container rounded-full -translate-x-40 translate-y-32 animate-pulse delay-150"></div>
                  
                  {/* Decorative Scan Line */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-container/5 to-transparent h-20 w-full animate-scan"></div>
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

const metrics = [
  { icon: "fitness_center", title: "THE DEADLIFT", tier: "1.5x Bodyweight", progress: "65%", average: "142.5 KG" },
  { icon: "reorder", title: "THE SQUAT", tier: "1.25x Bodyweight", progress: "48%", average: "115.0 KG" },
  { icon: "vertical_align_top", title: "OVERHEAD PRESS", tier: "0.75x Bodyweight", progress: "32%", average: "65.0 KG" },
];

const dietProtocols = [
  {
    title: "SATTVIC POWERHOUSE",
    description: "Vegetarian-based hypertrophy. Focus on Sprouted Moong, Malai Paneer, and Greek-style Dahi for dense essential amino acids.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCbW0xJ4yxero-0s9n1P-KYqsSrxsDj9M3pmS3gD9fBgyExTK1OQoEvD8ueHSMih0dY6g_NitURLKRuJoRRJJq346Yzxw3rg8igxiaQl_DB77NOgExlRiF_-uOMmHAiedcDWZkp56ZcBMp1-g_Fgp2kK7Oezn_o7RVzmQGh24FiUZJWs9EVOp3TJ03s780QP__DGh_s-Y0pFwtWzExNgRzRzmkLF6tz6gxbrJYZwkTS2lDD8xWMRYscqkboXhuIb-smMHJQriRHgzj2",
    highlights: ["28g Protein / Serving", "Anti-inflammatory Spices"],
    borderColor: "border-l-primary-container",
    overlayColor: "bg-primary-container/10",
    bulletColor: "bg-primary-container",
  },
  {
    title: "THE RAJPUT PROTOCOL",
    description: "Aggressive mass gain. Focus on Lean Poultry, Red Meats, and Bajra Roti. Engineered for maximum testosterone support.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCa7pBn7p0JowCy3IZ2Ixj2ZaqcI9k8u-eFo6gYmROtdNhcEwYhJw3Y9vx2l-NwhSMQil9n6qY1NVOJgxvy0WvTs2ezay3xQ0lO2RMbvholtSvdEq6xBHAfmxnsCbSOgQXCYz9PbDcuOXFPYYm0KA6kA3Vt7wwuSzvxc6pO3dvjDlDbK_5y-IUB_cXjtGySkFCuRFBO9vZDJf0lZHJp_2uqPZriZfSjjX_S8yTQmpHUgzo0bcdErfTOm6jVy9wskZXtx4E7amrXcpJ8",
    highlights: ["45g Protein / Serving", "Complex Whole Grains"],
    borderColor: "border-l-secondary-container",
    overlayColor: "bg-secondary-container/10",
    bulletColor: "bg-secondary-container",
  },
  {
    title: "THE DECCAN HYBRID",
    description: "Endurance and lean muscle. Focus on Legumes, Fish (Pomfret), and Brown rice. Optimized for fat oxidation.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD7IxZzRzfOJbEPp0I_HeiuWGTSJxAyys9j8d8sX1di9SI-hMJkJOpIh3er-SZnQzNW9m7zsdfpZVWKBye27Y4VuHQ1Jy1SEKd3zKY8cSBl1gvuwind5sIoXHbJDMHUDNUrNyfaylWGyV7iOSD8OrsW2mXOhAcXlTddbkpNOHZLydSYBaG7XJnpB-jON2iOWhCu2zAQAUPkge3buGMWAs1JlYgaCIuGUl-pRDSn9uq09B-lw2uTbZmKGjT3raeSVuuUZjj7wPoZIUMX",
    highlights: ["35g Protein / Serving", "Omega-3 Rich Profiles"],
    borderColor: "border-l-tertiary-container",
    overlayColor: "bg-tertiary-container/10",
    bulletColor: "bg-tertiary-container",
  },
];

const commanders = [
  { 
    name: "CMDR. VIKRAM", 
    role: "STRENGTH SPECIALIST", 
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMQXQJ20aXEhdFXct8vJtq3kxCQHUEeUif3L5NP5NYNTEKkejlAOVUWXK48bPvWqeINhLzunMztV7SlpYbtOan1lbZ_QXAL7-zGkbKKz8Fyl6qYljq_ihe8u_ZcZE-cCQC7J3ISB5YevTw0hvuW6gUh2RzATHMlFwzF8ptFQMneE7VWijeyFI7xLplHQRnNAi2micY0UqeLW1BrSEPQNmLJejVrPwhi-MBFQ4TCEmnWOHgXy6vwge5W2f6zrAqMzVpYBy1DyUPDMIJ", 
    bio: "Ex-Para SF conditioning veteran. Specialist in Compound Mechanics, CNS adaptation, and elite-level protocol design.", 
    tagColor: "text-primary-container" 
  },
  { 
    name: "LT. SARAH", 
    role: "MOBILITY OPS", 
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCMPepeiLG1C0uZWZfRyjN3QHQ6OcLOM-OQMecMcTVvvLgwd36W7IU7G1hAQ-pwlrduIkCIyXhy7H-ClP6OLZtCkuqLN5DxGMPJroGPfacx80jtjhFXjcUbgh7NN14ZwLKoUlucHGrKMHH_74DdluboyqQvtyRrJ6H-w652vO9lIydONWnpPpDwQOTnacnGGzh3tFQmzQMfPLPGBWlxh6adUuqyhAOG43_XABTfLjne_q6jYBf3RIqTqjMD39diKOQfvBi-QfFB9CEn", 
    bio: "Fascial stretch therapist. Focus on combat-ready joint integrity, flow, and recovery for high-intensity athletes.", 
    tagColor: "text-secondary-container" 
  },
];

const logs = [
  { name: "ARJUN S.", quote: "Lost 12kg, gained tactical discipline. Astra isn't about looking good; it's about becoming a higher-functioning machine.", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBG5Uv1ANdUHli-LNmlOls5B66ksslQHxnjsrZ2QGWH9uxPrZ3kFhHndTMHnU84kZLqpPgPl_hfAhm0d5vsrZVqiL8doAO6BF2Bxa4U-jxd5YmLYf-nSojYok0gZwJkJRniHVI2dCOeZqTo6F04h6yAl8Y-grwlpj4-J4jS-flBrmRaKAR8xP0_t5h6B7TbQ1t850QhzPnQDRKHFOcWAADdUgsFTSpdbitbMxEP_ciLct9xmsxqxi-D-HSYKQtQqO4zkeOLTibBITTV", stats: [{ label: "FAT_LOSS", value: "-12.4 KG" }, { label: "STRENGTH_GAIN", value: "+40 KG (SQ)" }] },
  { name: "PRIYA K.", quote: "Commanders here don't accept excuses. My mobility has tripled, and my overhead press is finally elite.", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCz4lvoLuPRxJqLKQCsgJSwi9E-x9Cha6BneGn8IcZnZNpiWvWtlF8Ls8dQaAnFIj9zKGEhj2n6nXKKDwpDIsNPIKEktNdEBN4qhwHhfrhNhuYUSZSXB3_NSUZKerq-lek6mUZ4ajMcXe-7-fB_GhsButrD0oNohq0W6SjT5fohMluDqw8Tt90OK8_ypfEzo4KUcWaC6poLNcgioCt9xV71eazXk54Zfo-UPtUhB2b3n2tvePlrOC5RsTPod9jn4a8RTyKKdk6j2nbD", stats: [{ label: "LEAN_MASS", value: "+3.2 KG" }, { label: "RANK", value: "VETERAN" }] },
];

const locations = [
  { name: "MUMBAI - BANDRA HQ", hours: "24/7" },
  { name: "BENGALURU - KORAMANGALA", hours: "24/7" },
  { name: "DELHI - GK II", hours: "05:00 - 23:00" },
];

