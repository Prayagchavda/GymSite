import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reticle from "@/components/Reticle";
import Image from "next/image";

export default function TrainersPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="section-p">
        <header className="container mx-auto px-8 mb-16 md:mb-20 max-w-screen-2xl pt-32">
          <div className="flex flex-col md:flex-row items-end justify-between gap-8">
            <div className="max-w-3xl">
              <span className="text-primary-container font-headline tracking-widest uppercase text-sm mb-4 block">
                Elite Human Performance
              </span>
              <h1 className="text-hero font-headline font-bold leading-none tracking-tighter uppercase text-white mb-8">
                MEET OUR <span className="text-primary-container">MASTER TRAINERS</span>
              </h1>
              <p className="text-xl text-on-surface-variant font-light max-w-2xl leading-relaxed">
                Learn from India's most qualified fitness experts. Our coaches are dedicated to your personal transformation and peak performance through scientific discipline and professional excellence.
              </p>
            </div>
            <div className="hidden md:block text-right pb-2">
              <div className="text-5xl font-headline font-bold text-outline-variant">04.0</div>
              <div className="text-xs uppercase tracking-[0.3em] text-outline">Expert Tiers</div>
            </div>
          </div>
        </header>

        {/* Trainer Grid */}
        <section className="container-custom px-4 md:px-12 mb-32 mx-auto max-w-screen-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-1">
            {/* CMDR. VIKRAM */}
            <div className="lg:col-span-8 bg-surface-low ghost-border overflow-hidden group min-h-[500px]">
              <div className="flex flex-col md:flex-row h-full">
                <div className="md:w-1/2 relative min-h-[400px] md:h-full overflow-hidden">
                  <Reticle position="tl" className="border-primary-container z-20" />
                  <Image
                    alt="CMDR. VIKRAM"
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMQXQJ20aXEhdFXct8vJtq3kxCQHUEeUif3L5NP5NYNTEKkejlAOVUWXK48bPvWqeINhLzunMztV7SlpYbtOan1lbZ_QXAL7-zGkbKKz8Fyl6qYljq_ihe8u_ZcZE-cCQC7J3ISB5YevTw0hvuW6gUh2RzATHMlFwzF8ptFQMneE7VWijeyFI7xLplHQRnNAi2micY0UqeLW1BrSEPQNmLJejVrPwhi-MBFQ4TCEmnWOHgXy6vwge5W2f6zrAqMzVpYBy1DyUPDMIJ"
                    fill
                  />
                  <div className="absolute top-6 left-6 bg-primary-container text-[#001f27] px-4 py-1.5 text-[10px] font-headline font-bold uppercase tracking-widest z-30 glow-primary">
                    Master Trainer
                  </div>
                </div>
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-between bg-surface-high">
                  <div>
                    <h3 className="text-3xl md:text-5xl font-headline font-bold uppercase text-white mb-4 italic tracking-tighter">CMDR. VIKRAM</h3>
                    <div className="flex flex-wrap gap-2 mb-10">
                      <span className="bg-surface-lowest border border-outline/10 px-3 py-1 text-[8px] md:text-[10px] text-on-surface-variant tracking-[0.2em] uppercase font-bold">
                        Strength Specialist
                      </span>
                      <span className="bg-surface-lowest border border-outline/10 px-3 py-1 text-[8px] md:text-[10px] text-on-surface-variant tracking-[0.2em] uppercase font-bold">
                        Compound Mechanics
                      </span>
                    </div>
                    <div className="mb-12">
                      <p className="text-[10px] text-primary-container uppercase tracking-[0.3em] font-bold mb-4">
                        Coaching_Philosophy
                      </p>
                      <p className="text-sm md:text-base text-on-surface-variant leading-relaxed italic uppercase font-light">
                        "Ex-Para SF conditioning. Performance is not an accident; it's the result of precise mechanical engineering and mental fortitude."
                      </p>
                    </div>
                  </div>
                  <button className="w-full bg-primary-container text-[#001f27] py-5 font-headline font-black uppercase tracking-[0.2em] hover:bg-primary transition-all glow-primary">
                    TRAIN WITH ME
                  </button>
                </div>
              </div>
            </div>

            {/* LT. SARAH */}
            <div className="lg:col-span-4 bg-surface-low ghost-border flex flex-col group min-h-[600px]">
              <div className="h-72 md:h-80 relative overflow-hidden">
                <Image
                  alt="LT. SARAH"
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMPepeiLG1C0uZWZfRyjN3QHQ6OcLOM-OQMecMcTVvvLgwd36W7IU7G1hAQ-pwlrduIkCIyXhy7H-ClP6OLZtCkuqLN5DxGMPJroGPfacx80jtjhFXjcUbgh7NN14ZwLKoUlucHGrKMHH_74DdluboyqQvtyRrJ6H-w652vO9lIydONWnpPpDwQOTnacnGGzh3tFQmzQMfPLPGBWlxh6adUuqyhAOG43_XABTfLjne_q6jYBf3RIqTqjMD39diKOQfvBi-QfFB9CEn"
                  fill
                />
              </div>
              <div className="p-8 md:p-10 flex-grow flex flex-col bg-surface-high">
                <div className="mb-8">
                  <span className="text-primary-container text-[10px] font-bold tracking-[0.4em] uppercase block mb-2">
                    Mobility_Ops
                  </span>
                  <h3 className="text-3xl font-headline font-bold uppercase text-white italic tracking-tighter">LT. SARAH</h3>
                </div>
                <div className="mb-10 space-y-8">
                  <div>
                    <p className="text-[10px] text-outline uppercase font-bold tracking-[0.2em] mb-2">
                      Expertise_Zone
                    </p>
                    <p className="text-xs md:text-sm text-foreground uppercase tracking-widest font-light">Fascial Stretch Therapy,<br /> Combat Mobility Protocols</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-outline uppercase font-bold tracking-[0.2em] mb-2">
                      Commander_Directive
                    </p>
                    <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed uppercase font-light">
                      Empowering elite results through joint integrity and tactical flow.
                    </p>
                  </div>
                </div>
                <button className="mt-auto w-full ghost-border text-primary-container py-4 font-headline font-bold uppercase text-xs tracking-[0.2em] hover:bg-primary-container hover:text-[#001f27] transition-all">
                  BOOK CONSULTATION
                </button>
              </div>
            </div>

             {/* Trainer 3: ARJUN S. */}
             <div className="lg:col-span-4 bg-surface-low ghost-border flex flex-col group min-h-[600px]">
              <div className="h-72 md:h-80 relative overflow-hidden">
                <Image 
                  alt="ARJUN S." 
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMLPizXmbQxC7GTRMIxGC1FM9TFrOsgwzRF01fuj8RJ7iGCvZbcCHqJtnUxm-aOFOhmm8fpG2qcA9HDweRQeFE9pKvmFu4W-Ei6_W2b-hBSYkU9HYhrtOFno2hxfGsB6Cg6RNZ_cGKNxvPWJxPBCLuIv3gkv7F287WANH8I4mT44uxU2iO37mdOFKFDuxgzuczJHQfelm1FfpErK65CMYU-5XBcdzWyHa7aCW50TKnasz5hhmEHSIOaX1FBw7Bs7pD1ICZaLQAkyg8" 
                  fill
                />
              </div>
              <div className="p-8 md:p-10 flex-grow flex flex-col bg-surface-high">
                <div className="mb-8">
                  <span className="text-primary-container text-[10px] font-bold tracking-[0.4em] uppercase block mb-2">Senior_Expert</span>
                  <h3 className="text-3xl font-headline font-bold uppercase text-white italic tracking-tighter">ARJUN S.</h3>
                </div>
                <div className="mb-10 space-y-8">
                  <div>
                    <p className="text-[10px] text-outline uppercase font-bold tracking-[0.2em] mb-2">Expertise_Zone</p>
                    <p className="text-xs md:text-sm text-foreground uppercase tracking-widest font-light">Hypertrophy Systems,<br /> Advanced Powerlifting</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-outline uppercase font-bold tracking-[0.2em] mb-2">Commander_Directive</p>
                    <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed uppercase font-light">Structural integrity is the only foundation for aesthetic perfection.</p>
                  </div>
                </div>
                <button className="mt-auto w-full ghost-border text-primary-container py-4 font-headline font-bold uppercase text-xs tracking-[0.2em] hover:bg-primary-container hover:text-[#001f27] transition-all">BOOK CONSULTATION</button>
              </div>
            </div>

            {/* Trainer 4: SANA KULKARNI */}
            <div className="lg:col-span-8 bg-surface-low ghost-border overflow-hidden group min-h-[500px]">
              <div className="flex flex-col md:flex-row-reverse h-full">
                <div className="md:w-1/2 relative min-h-[400px] md:h-full overflow-hidden">
                  <Image 
                    alt="Sana Kulkarni" 
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcYbM1TgbcwHmJ-TrgpfqSh6_sdevOwm2oJKOMBVy1kt3BX_NeefJW0aqlCL2qXl6w8A1pGMhSXv0C13CnJH7uWj0PBiy8F2GMvvbffLUZX-XSUJDbk3jA8nL0D_YO20WgaDkwzeogg4cNH-adh6pi5NFqGpJoORjAVm76dNI5KrbcOqobqb8EgPsUCYQImneg8sl_6HKg5o_ABAjCNoT6Qg2MUd-Trjjt1pEdHWQ1rOWB7pMakwWQi2SBPGJyAPTUEtXc4z7yJ7ph" 
                    fill
                  />
                  <div className="absolute top-6 right-6 bg-tertiary-container text-[#221b00] px-4 py-1.5 text-[10px] font-headline font-bold uppercase tracking-widest z-30">Master Trainer</div>
                </div>
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-between bg-surface-high">
                  <div>
                    <h3 className="text-3xl md:text-5xl font-headline font-bold uppercase text-white mb-4 italic tracking-tighter">SANA KULKARNI</h3>
                    <div className="flex flex-wrap gap-2 mb-10">
                      <span className="bg-surface-lowest border border-outline/10 px-3 py-1 text-[8px] md:text-[10px] text-on-surface-variant tracking-[0.2em] uppercase font-bold">Metabolic_Conditioning</span>
                      <span className="bg-surface-lowest border border-outline/10 px-3 py-1 text-[8px] md:text-[10px] text-on-surface-variant tracking-[0.2em] uppercase font-bold">Functional_Mobility</span>
                    </div>
                    <div className="mb-12">
                      <p className="text-[10px] text-primary-container uppercase tracking-[0.3em] font-bold mb-4">Coaching_Philosophy</p>
                      <p className="text-sm md:text-base text-on-surface-variant leading-relaxed italic uppercase font-light">"Discipline in the kitchen, precision on the floor. Empowering peak performance through hormonal balance."</p>
                    </div>
                  </div>
                  <button className="w-full bg-primary-container text-[#001f27] py-5 font-headline font-black uppercase tracking-[0.2em] hover:bg-primary transition-all glow-primary">TRAIN WITH ME</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Commitment Section */}
        <section className="bg-surface-low py-24 md:py-32 relative overflow-hidden border-y border-outline/5">
          <div className="absolute right-0 top-0 opacity-5 pointer-events-none hidden lg:block translate-y-[-20%]">
            <span className="text-[25rem] font-headline font-black text-outline leading-none select-none italic">
              ASTRA
            </span>
          </div>
          <div className="container-custom px-4 md:px-12 mx-auto max-w-screen-2xl relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center">
              <div>
                <h2 className="text-h2 font-headline font-bold uppercase text-white mb-12 tracking-tighter italic">
                  THE COACH'S <br /><span className="text-primary-container">COMMITMENT</span>
                </h2>
                <div className="space-y-12">
                  <div className="flex gap-6 md:gap-10">
                    <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 bg-surface-high ghost-border flex items-center justify-center relative">
                       <Reticle position="tl" className="opacity-30" />
                      <span className="material-symbols-outlined text-primary-container text-2xl md:text-3xl">verified_user</span>
                    </div>
                    <div>
                      <h4 className="text-xl md:text-2xl font-headline font-bold text-white uppercase mb-3 italic tracking-tight">
                        Absolute Professionalism
                      </h4>
                      <p className="text-xs md:text-sm text-on-surface-variant uppercase tracking-widest leading-relaxed font-light">
                        Our experts maintain the highest standards of ethics and technical excellence in the industry. No compromises.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-6 md:gap-10">
                    <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 bg-surface-high ghost-border flex items-center justify-center relative">
                      <Reticle position="br" className="opacity-30" />
                      <span className="material-symbols-outlined text-primary-container text-2xl md:text-3xl">monitoring</span>
                    </div>
                    <div>
                       <h4 className="text-xl md:text-2xl font-headline font-bold text-white uppercase mb-3 italic tracking-tight">
                        Results-Driven Strategy
                      </h4>
                      <p className="text-xs md:text-sm text-on-surface-variant uppercase tracking-widest leading-relaxed font-light">
                        Every protocol is backed by data and adjusted dynamically to ensure your peak performance goals are met.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative group">
                <div className="glass-panel p-8 md:p-12 ghost-border relative overflow-hidden">
                  <Reticle position="tl" className="border-primary-container" />
                  <div className="mb-10 flex justify-between items-start">
                    <span className="material-symbols-outlined text-primary-container text-4xl md:text-6xl group-hover:scale-110 transition-transform">analytics</span>
                    <span className="text-[10px] md:text-xs text-outline tracking-[0.5em] uppercase font-bold">System_Ready</span>
                  </div>
                  <p className="text-xs md:text-base font-headline text-on-surface-variant mb-10 uppercase tracking-[0.1em] leading-relaxed font-light">
                    Our Master Trainers are certified by globally recognized institutions (NASM, ACSM, ACE) and hold specialized certifications in nutritional science and biomechanics.
                  </p>
                  <div className="flex gap-4">
                    <div className="h-1 bg-primary-container flex-grow animate-pulse"></div>
                    <div className="h-1 bg-surface-highest w-12"></div>
                    <div className="h-1 bg-surface-highest w-4"></div>
                  </div>
                  
                  {/* Decorative Scan Line */}
                  <div className="absolute inset-x-0 top-0 h-px bg-primary-container/20 group-hover:top-full transition-all duration-[3000ms] ease-linear"></div>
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

