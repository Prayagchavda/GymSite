"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reticle from "@/components/Reticle";
import { useState } from "react";

export default function JoinPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    rank: "CADET", // Fitness Goal
    status: "ACTIVE", // Experience Level
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Enlistment Data:", formData);
    alert("SYSTEM_SUCCESS: YOUR DATA HAS BEEN ENCRYPTED AND SENT TO HQ.");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary-container selection:text-[#001f27]">
      <Navbar />

      <main className="section-p relative overflow-hidden">
        {/* Visual Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-container/5 to-transparent pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-to-r from-primary-container/5 to-transparent pointer-events-none"></div>

        <div className="container mx-auto px-8 mx-auto max-w-screen-2xl relative z-10">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            
            {/* Left Content */}
            <div className="lg:w-1/2">
              <div className="flex items-center gap-4 mb-8">
                <span className="h-px w-10 bg-primary-container"></span>
                <span className="text-primary-container font-headline tracking-[0.5em] uppercase text-[10px] md:text-sm font-bold">
                  Operational_Enlistment
                </span>
              </div>
              <h1 className="text-h1 font-headline font-bold text-white uppercase tracking-tighter leading-[0.85] mb-8">
                ENLIST IN THE <br /><span className="text-primary-container italic">ARMORY</span>
              </h1>
              <p className="text-base md:text-xl text-on-surface-variant font-light max-w-xl leading-relaxed uppercase tracking-wide mb-12">
                This is the final checkpoint. Provide your biological data to receive your tactical training protocol and membership credentials.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="bg-surface-low p-8 ghost-border">
                  <h4 className="font-headline font-bold text-white text-lg mb-2 uppercase italic tracking-tighter">Instant Deployment</h4>
                  <p className="text-xs text-outline uppercase leading-relaxed font-light">Get immediate access to digital training logs upon verification.</p>
                </div>
                <div className="bg-surface-low p-8 ghost-border">
                  <h4 className="font-headline font-bold text-white text-lg mb-2 uppercase italic tracking-tighter">Secure Intel</h4>
                  <p className="text-xs text-outline uppercase leading-relaxed font-light">Your physical data is stored in our encrypted digital armory.</p>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:w-1/2 w-full">
              <div className="glass-panel p-8 md:p-12 ghost-border relative">
                <Reticle position="tl" className="border-primary-container" />
                <Reticle position="br" className="border-primary-container" />
                
                <h3 className="font-headline text-2xl font-black text-white uppercase mb-10 tracking-[0.2em] italic">
                  ENLISTMENT_FORM_V4
                </h3>

                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label className="text-[10px] text-primary-container font-bold uppercase tracking-[0.3em]">Operator_Name</label>
                    <input 
                      required
                      type="text"
                      name="fullName"
                      placeholder="ENTER FULL NAME"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full bg-surface-highest/50 border border-outline/20 p-5 text-white font-headline text-sm tracking-widest focus:border-primary-container focus:outline-none transition-all placeholder:text-outline/30 uppercase"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-[10px] text-primary-container font-bold uppercase tracking-[0.3em]">Comms_Channel</label>
                    <input 
                      required
                      type="email"
                      name="email"
                      placeholder="EMAIL ADDRESS"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-surface-highest/50 border border-outline/20 p-5 text-white font-headline text-sm tracking-widest focus:border-primary-container focus:outline-none transition-all placeholder:text-outline/30 uppercase"
                    />
                  </div>

                  {/* Two Column Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Rank / Goal */}
                    <div className="space-y-2">
                      <label className="text-[10px] text-primary-container font-bold uppercase tracking-[0.3em]">Objective_Rank</label>
                      <select 
                        name="rank"
                        value={formData.rank}
                        onChange={handleChange}
                        className="w-full bg-surface-highest/50 border border-outline/20 p-5 text-white font-headline text-sm tracking-widest focus:border-primary-container focus:outline-none transition-all appearance-none cursor-pointer uppercase"
                      >
                        <option value="CADET">HYPERTROPHY (CADET)</option>
                        <option value="COMMANDO">STRENGTH (COMMANDO)</option>
                        <option value="WARRIOR">FAT LOSS (WARRIOR)</option>
                        <option value="ELITE">HYBRID (ELITE)</option>
                      </select>
                    </div>

                    {/* Status / Experience */}
                    <div className="space-y-2">
                      <label className="text-[10px] text-primary-container font-bold uppercase tracking-[0.3em]">Ops_Experience</label>
                      <select 
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="w-full bg-surface-highest/50 border border-outline/20 p-5 text-white font-headline text-sm tracking-widest focus:border-primary-container focus:outline-none transition-all appearance-none cursor-pointer uppercase"
                      >
                        <option value="NEWBIE">RECRUIT (0-1 YR)</option>
                        <option value="ACTIVE">ACTIVE (1-3 YRS)</option>
                        <option value="VETERAN">VETERAN (3-5 YRS)</option>
                        <option value="LEGEND">OPERATOR (5+ YRS)</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label className="text-[10px] text-primary-container font-bold uppercase tracking-[0.3em]">Intel_Briefing</label>
                    <textarea 
                      name="message"
                      rows={4}
                      placeholder="ANY SPECIFIC REQUIREMENTS OR INJURIES..."
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-surface-highest/50 border border-outline/20 p-5 text-white font-headline text-sm tracking-widest focus:border-primary-container focus:outline-none transition-all placeholder:text-outline/30 uppercase resize-none"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button 
                    type="submit"
                    className="w-full bg-primary-container text-[#001f27] py-6 font-headline font-black uppercase tracking-[0.4em] text-lg hover:bg-primary transition-all glow-primary active:scale-95 duration-300"
                  >
                    DEPLOY DATA
                  </button>

                  <div className="pt-4 text-center">
                    <p className="text-[8px] text-outline uppercase tracking-[0.5em] animate-pulse">Establishing_Secure_Connection...</p>
                  </div>
                </form>
              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
