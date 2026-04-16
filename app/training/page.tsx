import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reticle from "@/components/Reticle";
import Image from "next/image";
import Link from "next/link";

export default function TrainingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground hud-grid selection:bg-primary-container selection:text-[#001f27]">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative h-[80vh] md:h-[921px] flex items-center overflow-hidden border-b border-outline/10">
          <div className="absolute inset-0 z-0">
            <Image
              className="object-cover grayscale opacity-30 contrast-125"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVvXLLlONruWXFzlBqvcCbchZzczU5lEK52rXiIOKGDmf9HwUIYhjfJfZr6wDAgPLp5cenEq_Zygm3achFKp0HoUJLh2HWCUWMNyBI7LOSilHM6W7MzI_m0oGpPtYzptiGPMW_rWgT41MPYXiJCTBhDWyTkIGtiCcHt3kshZ2bzgG8lH0qFONbDT07Cb5OyuOsRV9uYJ4_nmpW8wTA0-rZK8ZNmhMz-7m-dAwRDBSzeWaM48LoXZsMfZInfVykxFuFJfKS7F0jAeGv"
              alt="Elite Training Facility"
              fill
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent"></div>
          </div>
          <div className="container mx-auto px-8 relative z-10 w-full max-w-screen-2xl">
            <div className="max-w-4xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-[2px] w-12 bg-primary-container"></div>
                <span className="font-headline uppercase tracking-[0.3em] text-primary text-sm font-bold">Performance Excellence</span>
              </div>
              <h1 className="font-headline text-7xl md:text-9xl font-black italic tracking-tighter leading-[0.85] mb-8 uppercase text-white">
                ELITE TRAINING <br/> <span className="text-primary-container glow-primary">PROGRAMS.</span>
              </h1>
              <p className="font-body text-xl text-on-surface-variant max-w-xl leading-relaxed mb-10">
                Scientifically backed training protocols designed for real results. Experience the next level of human performance in our premium athletic environment.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link 
                  href="/join"
                  className="bg-primary-container text-[#001f27] px-10 py-4 font-headline font-bold text-lg tracking-widest uppercase hover:bg-primary transition-all glow-primary text-center"
                >
                  START TRAINING
                </Link>
                <button className="border border-outline px-10 py-4 font-headline font-bold text-lg tracking-widest uppercase hover:bg-surface-container-highest transition-all">
                  VIEW PROGRAM DETAILS
                </button>
              </div>
            </div>
          </div>
          <div className="absolute bottom-12 right-12 hidden lg:block border-l-2 border-b-2 border-primary-container p-8 glass-panel">
            <div className="font-headline text-xs tracking-widest text-outline uppercase mb-3">Facility Status</div>
            <div className="flex items-center gap-3 text-primary font-bold">
              <span className="w-2.5 h-2.5 bg-primary-container animate-pulse"></span>
              PEAK_READY_STATE
            </div>
          </div>
        </section>

        {/* Methodology Section */}
        <section className="section-p bg-surface-low border-b border-outline/5">
          <div className="container-custom px-4 md:px-12 mx-auto max-w-screen-2xl">
            <div className="grid lg:grid-cols-2 gap-20 lg:gap-32 items-center">
              <div className="relative order-2 lg:order-1 max-w-xl mx-auto lg:max-w-none group">
                <div className="absolute -top-6 -left-6 w-16 h-16 border-t-2 border-l-2 border-primary-container transition-all group-hover:w-24 group-hover:h-24"></div>
                <Image
                  className="w-full aspect-square object-cover grayscale opacity-80 group-hover:opacity-100 transition-all duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAQgcQ7DwPBSXzaDHOvZxEOUk-9Bd1Rr6hrYu7Apw6AH17Js8i3_bVRn1ny8yx8LgzhMRCZPtZy0WCXv5GV1eZgFxZsLJle8oMYq_4IoBvhJr2gFxOlorZss84lhMLHLQuRuPMF3KsvKbTW0T-s8ZyyjLEmuvvkhirYIY7LMK6QiGQLaW7K_9SNl4dJ4eNLx1Z2_3kRP6RAe0K_FsYgJ91gvIgzwi9dgrLId4Ar4glZ6BS7wk9t6ObGfifLbGsb8OEHq7jrmiDvQRS"
                  alt="Training Methodology"
                  width={600}
                  height={600}
                />
                <div className="absolute -bottom-6 -right-6 w-16 h-16 border-b-2 border-r-2 border-primary-container transition-all group-hover:w-24 group-hover:h-24"></div>
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="text-h2 font-headline font-bold tracking-tighter mb-12 uppercase italic text-white leading-none">THE ASTRA <br /><span className="text-primary-container">METHODOLOGY</span></h2>
                <div className="space-y-10">
                  {principles.map((p, idx) => (
                    <div key={idx} className="flex gap-8 group">
                      <div className="text-primary-container font-headline text-3xl md:text-5xl font-black italic opacity-20 group-hover:opacity-100 transition-opacity">0{idx + 1}</div>
                      <div>
                        <h4 className="font-headline text-xl md:text-2xl font-bold mb-3 uppercase italic text-white">{p.title}</h4>
                        <p className="text-sm md:text-base text-on-surface-variant leading-relaxed uppercase font-light max-w-md">{p.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Programs Section */}
        <section className="section-p bg-background">
          <div className="container-custom px-4 md:px-12 mx-auto max-w-screen-2xl">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 md:mb-24 gap-8">
              <div>
                <h2 className="text-h2 font-headline font-black tracking-tighter mb-4 italic uppercase text-white leading-none">OPERATIONAL<br />TRACKS</h2>
                <p className="text-outline uppercase tracking-[0.4em] text-[10px] md:text-xs font-bold">Select Deployment Sphere</p>
              </div>
              <div className="h-[1px] flex-grow bg-outline/10 hidden lg:block mx-12 mb-4"></div>
              <div className="font-headline text-[10px] text-primary-container uppercase tracking-[0.5em] bg-surface-low px-6 py-3 border border-outline/15 font-bold">Unit_Count: 03</div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-1">
              {tracks.map((track, idx) => (
                <div key={idx} className="group relative overflow-hidden bg-surface-high border border-outline/10 hover:border-primary-container/30 transition-all duration-500">
                  <div className="h-72 md:h-96 overflow-hidden relative">
                    <Image
                      className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-110 opacity-60 group-hover:opacity-80 group-hover:grayscale-0"
                      src={track.image}
                      alt={track.title}
                      fill
                    />
                    <div className="absolute inset-0 bg-primary-container/5 group-hover:bg-transparent transition-colors"></div>
                    <div className="absolute top-6 left-6 bg-background/80 backdrop-blur-md px-4 py-1.5 text-[8px] md:text-[10px] font-bold tracking-[0.5em] uppercase border border-outline/20">
                      TRACK_{track.code}
                    </div>
                  </div>
                  <div className="p-8 md:p-10 bg-surface-high">
                    <h3 className="font-headline text-2xl md:text-4xl font-bold mb-6 uppercase italic tracking-tighter group-hover:text-primary-container transition-colors">
                      {track.title}
                    </h3>
                    <p className="text-on-surface-variant mb-10 text-xs md:text-sm leading-relaxed uppercase font-light">
                      {track.description}
                    </p>
                    <div className="flex items-center justify-between pt-8 border-t border-outline/5">
                      <span className="font-headline text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase text-outline italic">Deployment: {track.duration}</span>
                      <button className="p-4 border border-outline/20 hover:bg-primary-container hover:border-primary-container hover:text-[#001f27] transition-all group-item">
                        <span className="material-symbols-outlined text-xl">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Coaches Section Preview */}
        <section className="section-p bg-surface-low border-t border-outline/10 overflow-hidden">
          <div className="container-custom px-4 md:px-12 mx-auto max-w-screen-2xl">
            <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
              <div className="lg:col-span-5">
                <h2 className="text-h1 font-headline font-black tracking-tighter mb-8 italic leading-[0.85] uppercase text-white">THE <br /><span className="text-primary-container">COMMANDERS</span></h2>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed mb-12 font-body uppercase font-light tracking-wide">
                  Our instructors are not coaches; they are veterans of physical culture. They provide the guidance needed to project your biology into its peak state.
                </p>
                <Link className="inline-flex items-center gap-6 text-primary tracking-[0.4em] font-headline font-bold text-xs md:text-sm group uppercase bg-background px-8 py-5 border border-outline/15 hover:bg-primary-container hover:text-[#001f27] transition-all" href="/trainers">
                  MEET_THE_UNIT 
                  <span className="material-symbols-outlined group-hover:translate-x-4 transition-transform text-2xl">arrow_right_alt</span>
                </Link>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { name: "VIKRAM", role: "Strength Lead", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMQXQJ20aXEhdFXct8vJtq3kxCQHUEeUif3L5NP5NYNTEKkejlAOVUWXK48bPvWqeINhLzunMztV7SlpYbtOan1lbZ_QXAL7-zGkbKKz8Fyl6qYljq_ihe8u_ZcZE-cCQC7J3ISB5YevTw0hvuW6gUh2RzATHMlFwzF8ptFQMneE7VWijeyFI7xLplHQRnNAi2micY0UqeLW1BrSEPQNmLJejVrPwhi-MBFQ4TCEmnWOHgXy6vwge5W2f6zrAqMzVpYBy1DyUPDMIJ" },
                  { name: "SARAH", role: "Mobility Ops", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCMPepeiLG1C0uZWZfRyjN3QHQ6OcLOM-OQMecMcTVvvLgwd36W7IU7G1hAQ-pwlrduIkCIyXhy7H-ClP6OLZtCkuqLN5DxGMPJroGPfacx80jtjhFXjcUbgh7NN14ZwLKoUlucHGrKMHH_74DdluboyqQvtyRrJ6H-w652vO9lIydONWnpPpDwQOTnacnGGzh3tFQmzQMfPLPGBWlxh6adUuqyhAOG43_XABTfLjne_q6jYBf3RIqTqjMD39diKOQfvBi-QfFB9CEn" }
                ].map((coach, idx) => (
                  <div key={idx} className="relative group overflow-hidden bg-background h-[400px] md:h-[500px] border border-outline/10 ghost-border">
                    <Image 
                      className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                      src={coach.image} 
                      alt={coach.name}
                      fill
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
                    <div className="absolute bottom-10 left-10">
                      <p className="text-primary-container font-headline font-bold text-[10px] tracking-[0.4em] mb-2 uppercase">COMMANDER_{coach.name}</p>
                      <p className="text-white font-headline font-black text-2xl md:text-3xl uppercase italic tracking-tighter">{coach.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-p relative overflow-hidden bg-background border-t border-outline/5">
          <div className="container-custom px-4 md:px-12 relative z-10 text-center mx-auto max-w-screen-2xl">
            <h2 className="text-h1 font-headline font-black tracking-tighter mb-8 italic uppercase leading-none text-white">READY FOR <br /><span className="text-primary-container">PEAK PERFORMANCE?</span></h2>
            <p className="text-on-surface-variant text-base md:text-xl mb-12 font-body max-w-2xl mx-auto uppercase font-light tracking-widest leading-relaxed">
              Elevate your potential with a performance-focused approach. Choose your deployment program today and begin the optimization.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <button className="bg-primary-container text-[#001f27] px-8 md:px-16 py-6 font-headline font-black text-lg md:text-xl tracking-widest uppercase hover:bg-primary transition-all glow-primary">START_DEPLOYMENT</button>
              <button className="glass-panel border border-outline/20 px-8 md:px-16 py-6 font-headline font-bold text-lg md:text-xl tracking-widest uppercase hover:bg-surface-highest transition-all text-white">SYSTEM_CATALOG</button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

const principles = [
  { title: "PRECISION BIOMETRICS", desc: "Every metric is logged and analyzed to calibrate your training for maximum efficiency and CNS adaptation." },
  { title: "ATHLETIC VERSATILITY", desc: "Our programs develop the complete machine: powerful, mobile, and functionally resilient for all operational levels." },
  { title: "PROGRESSIVE LOADING", desc: "We advance your parameters through careful mechanical stress to help you project into your peak potential." },
];

const tracks = [
  { title: "STRENGTH & POWER", description: "Focus on absolute force production, neurological efficiency, and structural bone density integrity.", duration: "12 WEEKS", code: "S1", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZNfVGQGkfxt2UdiVegKcW1Fl3UdAK1ulAYWtkuR5EKKYy4IukwkZ761KWQzO7aU_dur3FcfZs3LAxEjC0USouR4uDapVw1xgkcR-K7S9BxOtYb9lG_FUpnjsV_ye_ngtyuNlhJDKTOF7CAbQW8Bnbr7YWeykUD-mgAr-oE2kPkxmhLqEfOZtLMWJUHRe55yG9xqoRCR9LXrbfpDGvlbZdxi5C1XNfGjjgrcrBmZbTmNsUmwrQzLgFVbpdoEYTR0AEm_7_gt1qDZjk" },
  { title: "CONDITIONING", description: "High-intensity metabolic work fused with functional explosive patterns. Pure energy output optimization.", duration: "08 WEEKS", code: "C2", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-WhG7GAXocdIzEnalAckLRiYWpQu7WyeZsqp7vnbmZ2-THKiqWYlgTBxa-h5AQoOmXSqlwrd2lQmIgdaunkNz0JRsnnp8ylSxtLy0RJaY_5WYR-ZNXaQ3SvNr7kOAJ9JOfSVISM17FuAF3iqtEYnbkIWkhRuyv67KjitbDYI9IJ7QZYzxGcKuC_lF5jTkQqcxN3Nxch3GEYoFjHgQiHnrgdl_dDnH3RkCxPDiZ_JOjfyJ5P-Kd3Eo8zc2SOUXDgu4_2f4RFsM2cNx" },
  { title: "MOBILITY OPS", description: "Unlock joint potential and optimize synovial flow. Precision orthopedic recovery modules for long-term health.", duration: "ONGOING", code: "M3", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAh29Nbmcgs6a541f1mC2xt2GqWuzlKuKPqlNSnpQDuZ4XOlcaDqP3DycaL1xVkKvU5gkmO7RlXir3HMW_y9Pm1FdWqNrFjOdAIHJUKjvmQXhAcnbz4kAT4VTiQRKbCwwuTB-VlXCAfElAwUWQrYapUZP-IaAhlhsiWkXJRlfxaMhAsf20VY0PD6bGb30Ee-SnJAGIqF5q8lZyp-HnZuMusH7IYEcrWzo4ia2DF4mji4tyR4k4bblqpszk08eGUzXb7zsS1PMNyyTvM" },
];
