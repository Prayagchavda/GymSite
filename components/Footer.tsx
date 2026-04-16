export default function Footer() {
  return (
    <footer className="bg-surface-low border-t border-outline/10 section-p">
      <div className="container-custom px-4 md:px-8 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          <div className="text-center sm:text-left">
            <div className="text-xl md:text-2xl font-black text-white font-headline mb-6 uppercase tracking-tighter">
              ASTRA FITNESS
            </div>
            <p className="text-white/50 text-xs md:text-sm font-body leading-relaxed uppercase mb-8 max-w-xs mx-auto sm:mx-0">
              The premier physical optimization protocol for the modern human machine. Uncompromising precision in every protocol.
            </p>
            <div className="flex justify-center sm:justify-start gap-6 text-white/50">
              <span className="material-symbols-outlined hover:text-primary-container cursor-pointer transition-all hover:scale-110">public</span>
              <span className="material-symbols-outlined hover:text-primary-container cursor-pointer transition-all hover:scale-110">mail</span>
              <span className="material-symbols-outlined hover:text-primary-container cursor-pointer transition-all hover:scale-110">share</span>
            </div>
          </div>
          
          <div className="text-center sm:text-left">
            <h6 className="text-primary-container font-headline text-xs tracking-[0.2em] uppercase font-bold mb-8">
              EXPLORE
            </h6>
            <ul className="space-y-4 font-body text-xs md:text-sm tracking-wide uppercase">
              <li><a className="text-white/50 hover:text-white transition-colors" href="/gyms">FIND A GYM</a></li>
              <li><a className="text-white/50 hover:text-white transition-colors" href="/trainers">TRAINING LOGS</a></li>
              <li><a className="text-white/50 hover:text-white transition-colors" href="/nutrition">NUTRITION HUB</a></li>
              <li><a className="text-white/50 hover:text-white transition-colors" href="#">ELITE GEAR</a></li>
            </ul>
          </div>
          
          <div className="text-center sm:text-left">
            <h6 className="text-primary-container font-headline text-xs tracking-[0.2em] uppercase font-bold mb-8">
              LOCATIONS
            </h6>
            <ul className="space-y-4 font-body text-xs md:text-sm tracking-wide uppercase">
              <li><a className="text-white/50 hover:text-white transition-colors" href="#">MUMBAI</a></li>
              <li><a className="text-white/50 hover:text-white transition-colors" href="#">DELHI</a></li>
              <li><a className="text-white/50 hover:text-white transition-colors" href="#">BANGALORE</a></li>
              <li><a className="text-white/50 hover:text-white transition-colors" href="#">HYDERABAD</a></li>
            </ul>
          </div>
          
          <div className="text-center sm:text-left">
            <h6 className="text-primary-container font-headline text-xs tracking-[0.2em] uppercase font-bold mb-8">
              CONNECT
            </h6>
            <ul className="space-y-4 font-body text-xs md:text-sm tracking-wide uppercase">
              <li><a className="text-white/50 hover:text-white transition-colors" href="#">CONTACT</a></li>
              <li><a className="text-white/50 hover:text-white transition-colors" href="#">WHATSAPP</a></li>
              <li><a className="text-white/50 hover:text-white transition-colors" href="#">INSTAGRAM</a></li>
              <li><a className="text-white/50 hover:text-white transition-colors" href="#">YOUTUBE</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/20 text-[8px] md:text-[10px] tracking-[0.3em] uppercase font-headline text-center md:text-left">
            © 2024 ASTRA FITNESS. THE DIGITAL ARMORY. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-6">
            <span className="text-white/10 text-[8px] uppercase tracking-widest">Privacy_Protocol</span>
            <span className="text-white/10 text-[8px] uppercase tracking-widest">Security_Audit</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

