"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const navLinks = [
    { name: "TRAINING", href: "/training" },
    { name: "NUTRITION", href: "/nutrition" },
    { name: "MEMBERSHIP", href: "/membership" },
  ];

  return (
    <header className="bg-background/90 backdrop-blur-md border-b border-outline/10 sticky top-0 z-[100] h-20 flex items-center">
      <nav className="container-custom flex justify-between items-center w-full px-4 md:px-8 max-w-screen-2xl mx-auto">
        <Link 
          href="/" 
          className="text-2xl font-black tracking-tighter text-primary-container font-headline uppercase whitespace-nowrap group relative overflow-hidden"
        >
          <span className="relative z-10">ASTRA FITNESS</span>
          <div className="absolute inset-0 bg-primary-container/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-1">
          {navLinks.map((link) => (
            <Link 
              key={link.name}
              href={link.href} 
              className={`px-5 py-2 font-headline tracking-tighter uppercase font-bold text-sm transition-all duration-300 relative group ${
                pathname === link.href ? "text-primary-container" : "text-white/60 hover:text-white"
              }`}
            >
              {link.name}
              {pathname === link.href && (
                <span className="absolute bottom-0 left-5 right-5 h-[2px] bg-primary-container"></span>
              )}
              <span className="absolute bottom-0 left-5 right-5 h-[2px] bg-primary-container scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link 
            href="/join"
            className="hidden sm:block bg-primary-container text-[#001f27] font-headline font-bold uppercase px-6 py-2.5 tracking-widest hover:bg-primary transition-all active:scale-95 glow-primary text-xs"
          >
            JOIN ELITE
          </Link>
          
          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-primary-container relative z-[110]"
            aria-label="Toggle Menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-primary-container transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2.5" : ""}`}></span>
              <span className={`w-full h-0.5 bg-primary-container transition-all duration-300 ${isOpen ? "opacity-0" : ""}`}></span>
              <span className={`w-full h-0.5 bg-primary-container transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`lg:hidden fixed inset-0 bg-background/98 z-[105] transition-all duration-500 flex flex-col items-center justify-center p-8 ${
          isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
      >
        <div className="flex flex-col space-y-6 items-center text-center">
          {navLinks.map((link, idx) => (
            <Link 
              key={link.name}
              href={link.href} 
              className={`font-headline text-4xl font-black tracking-tighter uppercase transition-all duration-300 ${
                pathname === link.href ? "text-primary-container" : "text-white hover:text-primary-container"
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-12 w-full max-w-xs">
            <Link 
              href="/join"
              className="block w-full text-center bg-primary-container text-[#001f27] font-headline font-bold uppercase px-6 py-5 tracking-widest text-lg glow-primary"
            >
              JOIN THE ELITE
            </Link>
          </div>
        </div>
        
        {/* Decorative elements for HUD feel */}
        <div className="absolute top-10 left-10 w-20 h-20 border-t border-l border-primary-container/20"></div>
        <div className="absolute bottom-10 right-10 w-20 h-20 border-b border-r border-primary-container/20"></div>
        <div className="absolute top-1/2 left-4 -translate-y-1/2 text-[10px] text-primary-container/30 font-headline uppercase tracking-[0.5em] rotate-90 origin-left">
          System_Override
        </div>
      </div>
    </header>
  );
}

