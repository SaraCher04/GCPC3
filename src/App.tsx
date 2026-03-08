import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, 
  MapPin, 
  Users, 
  Trophy, 
  Clock, 
  Code2, 
  ChevronDown, 
  ExternalLink,
  Github,
  Twitter,
  Globe,
  Mail
} from 'lucide-react';

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/5 bg-cyber-darkest/80 backdrop-blur-md">
    <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          <div className="w-6 h-6 border-2 border-cyber-neon rounded-sm flex items-center justify-center rotate-45">
            <div className="w-2 h-2 bg-cyber-neon -rotate-45" />
          </div>
          <span className="font-black tracking-tighter text-2xl ml-1">GCPC</span>
        </div>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
        <a href="#about" className="hover:text-cyber-neon transition-colors">About</a>
        <a href="#info" className="hover:text-cyber-neon transition-colors">Info</a>
        <a href="#schedule" className="hover:text-cyber-neon transition-colors">Schedule</a>
        <a href="#faq" className="hover:text-cyber-neon transition-colors">FAQ</a>
      </div>
      <button className="bg-cyber-neon text-cyber-darkest px-6 py-2 rounded-full font-bold text-sm hover:cyber-glow transition-all">
        Register Now
      </button>
    </div>
  </nav>
);

const CountdownTimer = ({ targetDate }: { targetDate: Date }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex gap-4 md:gap-8">
      {[
        { label: 'Days', value: timeLeft.days },
        { label: 'Hours', value: timeLeft.hours },
        { label: 'Min', value: timeLeft.minutes },
        { label: 'Sec', value: timeLeft.seconds },
      ].map((item) => (
        <div key={item.label} className="flex flex-col items-center">
          <div className="text-3xl md:text-5xl font-mono font-bold text-cyber-neon tabular-nums">
            {String(item.value).padStart(2, '0')}
          </div>
          <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold mt-1">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
};

const CyberLight = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] animate-cyber-light opacity-20">
      <div className="absolute top-1/2 left-1/2 w-[2px] h-[1000px] bg-gradient-to-b from-transparent via-cyber-neon to-transparent blur-sm" />
    </div>
    <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] animate-cyber-light opacity-10" style={{ animationDelay: '-4s' }}>
      <div className="absolute top-1/2 left-1/2 w-[1px] h-[800px] bg-gradient-to-b from-transparent via-cyber-neon to-transparent blur-md" />
    </div>
  </div>
);

const InfoCard = ({ icon: Icon, title, value }: { icon: any, title: string, value: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm relative group overflow-hidden"
  >
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-neon/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="w-12 h-12 bg-cyber-neon/10 rounded-xl flex items-center justify-center mb-4 border border-cyber-neon/20">
      <Icon className="text-cyber-neon w-6 h-6" />
    </div>
    <h3 className="text-white/50 text-xs font-bold uppercase tracking-widest mb-1">{title}</h3>
    <p className="text-lg font-bold text-white leading-tight">{value}</p>
  </motion.div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-lg font-medium group-hover:text-cyber-neon transition-colors">{question}</span>
        <ChevronDown className={`w-5 h-5 text-white/30 transition-transform ${isOpen ? 'rotate-180 text-cyber-neon' : ''}`} />
      </button>
      <motion.div 
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <p className="pb-6 text-white/60 leading-relaxed">{answer}</p>
      </motion.div>
    </div>
  );
};

const InteractiveBackground = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      style={{ '--x': `${mousePos.x}px`, '--y': `${mousePos.y}px` } as any}
    >
      {/* Interactive Mouse Glow */}
      <div className="absolute inset-0 mouse-glow transition-opacity duration-300" />
      
      {/* Central Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyber-neon/5 rounded-full blur-[120px] opacity-50" />

      {/* Scanline Effect */}
      <div className="absolute inset-0 scanline opacity-10" />

      {/* Grid Lines */}
      <div className="absolute inset-0 cyber-grid opacity-5" />

      {/* Structured Circuit Lines (Angled) */}
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="var(--color-cyber-neon)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        {[...Array(8)].map((_, i) => (
          <g key={i}>
            <path 
              d={`M${i * 200},-100 L${i * 200 + 400},${window.innerHeight + 100}`} 
              stroke="url(#lineGrad)" 
              strokeWidth="0.5" 
              fill="none" 
            />
            <path 
              d={`M${window.innerWidth - i * 200}, -100 L${window.innerWidth - i * 200 - 400}, ${window.innerHeight + 100}`} 
              stroke="url(#lineGrad)" 
              strokeWidth="0.5" 
              fill="none" 
            />
          </g>
        ))}
      </svg>

      {/* Moving Pulses */}
      <div className="absolute inset-0">
        {/* Horizontal Pulses */}
        {[...Array(12)].map((_, i) => (
          <div 
            key={`h-${i}`}
            className="absolute h-[1px] w-48 bg-gradient-to-r from-transparent via-cyber-neon/30 to-transparent animate-pulse-h"
            style={{ 
              top: `${(i + 1) * 8}%`, 
              left: '0',
              '--duration': `${12 + Math.random() * 10}s`,
              '--delay': `${Math.random() * 10}s`
            } as any}
          />
        ))}
        {/* Vertical Pulses */}
        {[...Array(12)].map((_, i) => (
          <div 
            key={`v-${i}`}
            className="absolute w-[1px] h-48 bg-gradient-to-b from-transparent via-cyber-neon/30 to-transparent animate-pulse-v"
            style={{ 
              left: `${(i + 1) * 8}%`, 
              top: '0',
              '--duration': `${15 + Math.random() * 12}s`,
              '--delay': `${Math.random() * 12}s`
            } as any}
          />
        ))}
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const contestDate = new Date('2026-05-15T09:00:00');

  return (
    <div className="min-h-screen relative selection:bg-cyber-neon selection:text-cyber-darkest">
      <Navbar />
      
      <InteractiveBackground />
      <CyberLight />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-neon/10 border border-cyber-neon/20 text-cyber-neon text-[10px] font-bold uppercase tracking-widest mb-8"
          >
            <span className="w-1.5 h-1.5 bg-cyber-neon rounded-full animate-pulse" />
            Registration Open
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-extrabold tracking-tighter leading-[0.9] mb-12 uppercase relative z-10"
          >
            CHECK YOUR <br />
            <span className="text-cyber-neon text-glow">INBOXES!</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="relative mb-16"
          >
            <div className="absolute inset-0 bg-cyber-neon/20 blur-[100px] rounded-full" />
            <Mail className="w-48 h-48 md:w-64 md:h-64 text-cyber-neon stroke-[1px] relative z-10" />
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 max-w-2xl text-lg md:text-xl mb-12"
          >
            GDG Competitive Programming Competition. The ultimate ICPC-style challenge for university students and young developers in Algeria.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col md:flex-row items-center gap-6 mb-20"
          >
            <div className="flex items-center gap-3 text-white/40 text-sm font-medium">
              <Calendar className="w-4 h-4 text-cyber-neon" />
              May 15, 2026
            </div>
            <div className="hidden md:block w-1 h-1 bg-white/20 rounded-full" />
            <div className="flex items-center gap-3 text-white/40 text-sm font-medium">
              <Clock className="w-4 h-4 text-cyber-neon" />
              09:00 AM - 03:00 PM
            </div>
            <div className="hidden md:block w-1 h-1 bg-white/20 rounded-full" />
            <div className="flex items-center gap-3 text-white/40 text-sm font-medium">
              <MapPin className="w-4 h-4 text-cyber-neon" />
              ESI Algiers / Online
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-20"
          >
            <CountdownTimer targetDate={contestDate} />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button className="bg-cyber-neon text-cyber-darkest px-10 py-4 rounded-full font-extrabold text-lg hover:cyber-glow cyber-button-glow transition-all active:scale-95">
              Register Now
            </button>
            <button className="border border-white/10 bg-white/5 hover:bg-white/10 px-10 py-4 rounded-full font-extrabold text-lg transition-all active:scale-95">
              Learn More
            </button>
          </motion.div>
        </div>

        {/* Circuit Lines Visualization (Simplified) */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 pointer-events-none opacity-40">
          <svg viewBox="0 0 800 200" className="w-full h-full">
            <motion.path 
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              d="M400,200 L400,150 L300,100 L100,100" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5" 
              className="text-cyber-neon" 
            />
            <motion.path 
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
              d="M400,200 L400,150 L500,100 L700,100" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5" 
              className="text-cyber-neon" 
            />
            <motion.circle 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 2 }}
              cx="100" cy="100" r="4" 
              className="fill-cyber-neon shadow-lg shadow-cyber-neon" 
            />
            <motion.circle 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 2.5 }}
              cx="700" cy="100" r="4" 
              className="fill-cyber-neon shadow-lg shadow-cyber-neon" 
            />
            <motion.circle 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.5 }}
              cx="400" cy="200" r="6" 
              className="fill-cyber-neon shadow-lg shadow-cyber-neon" 
            />
            
            {/* Moving Pulse on Path */}
            <motion.circle
              r="3"
              className="fill-white"
              animate={{
                offsetDistance: ["0%", "100%"],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{ offsetPath: "path('M400,200 L400,150 L300,100 L100,100')" }}
            />
            <motion.circle
              r="3"
              className="fill-white"
              animate={{
                offsetDistance: ["0%", "100%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
                delay: 2
              }}
              style={{ offsetPath: "path('M400,200 L400,150 L500,100 L700,100')" }}
            />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8">What is <span className="text-cyber-neon">GCPC</span>?</h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              GCPC Algiers is the premier competitive programming competition organized by GDG Algiers. 
              It follows the prestigious ICPC format, challenging teams of three to solve complex algorithmic 
              problems under time pressure.
            </p>
            <div className="space-y-6">
              {[
                { title: 'ICPC-Style Format', desc: 'Teams of exactly 3 members working on a single computer.' },
                { title: '6-Hour Duration', desc: 'A grueling test of endurance, logic, and teamwork.' },
                { title: 'DomJudge System', desc: 'Automated online judging platform for real-time scoring.' },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="mt-1.5 w-2 h-2 bg-cyber-neon rounded-full shrink-0" />
                  <div>
                    <h4 className="font-bold text-white">{item.title}</h4>
                    <p className="text-sm text-white/50">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-cyber-neon/20 to-transparent border border-cyber-neon/20 p-8 flex items-center justify-center">
              <div className="grid grid-cols-2 gap-4 w-full h-full">
                <div className="bg-white/5 rounded-2xl border border-white/10 flex flex-col items-center justify-center p-4">
                  <span className="text-4xl font-mono font-bold text-cyber-neon">18+</span>
                  <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Problems</span>
                </div>
                <div className="bg-white/5 rounded-2xl border border-white/10 flex flex-col items-center justify-center p-4">
                  <span className="text-4xl font-mono font-bold text-cyber-neon">3</span>
                  <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Members/Team</span>
                </div>
                <div className="bg-white/5 rounded-2xl border border-white/10 flex flex-col items-center justify-center p-4">
                  <span className="text-4xl font-mono font-bold text-cyber-neon">6h</span>
                  <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Duration</span>
                </div>
                <div className="bg-cyber-neon rounded-2xl flex flex-col items-center justify-center p-4">
                  <Trophy className="w-8 h-8 text-cyber-darkest mb-2" />
                  <span className="text-[10px] uppercase tracking-widest text-cyber-darkest font-bold">Top Prizes</span>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-cyber-neon/30 rounded-tr-3xl" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-cyber-neon/30 rounded-bl-3xl" />
          </div>
        </div>
      </section>

      {/* Info Cards Section */}
      <section id="info" className="relative py-32 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-extrabold mb-4">Key Information</h2>
            <p className="text-white/40">Everything you need to know about the contest</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <InfoCard icon={Calendar} title="Date & Time" value="May 15, 2026 • 09:00 AM" />
            <InfoCard icon={MapPin} title="Venue" value="ESI Algiers / Online Platform" />
            <InfoCard icon={Users} title="Team Size" value="Exactly 3 members" />
            <InfoCard icon={Trophy} title="Prizes" value="Cash, Tech Gear & Certificates" />
            <InfoCard icon={Clock} title="Duration" value="6 Hours Non-stop" />
            <InfoCard icon={Code2} title="Languages" value="C, C++, Java, Python, Go" />
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section id="schedule" className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-extrabold mb-4">Event Timeline</h2>
            <p className="text-white/40">Mark your calendars for the key dates</p>
          </div>
          <div className="space-y-12 relative before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
            {[
              { time: 'April 1, 2026', title: 'Registration Opens', desc: 'Secure your team\'s spot early.' },
              { time: 'May 1, 2026', title: 'Registration Deadline', desc: 'Final call for all participants.' },
              { time: '08:00 AM', title: 'Check-in & Setup', desc: 'On-site registration and environment setup.' },
              { time: '09:00 AM', title: 'Contest Start', desc: 'The 6-hour challenge begins.' },
              { time: '03:00 PM', title: 'Contest End', desc: 'Judging phase and scoreboard freeze.' },
              { time: '04:30 PM', title: 'Results Ceremony', desc: 'Awarding the winners and closing.' },
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative pl-12"
              >
                <div className="absolute left-0 top-1.5 w-9 h-9 rounded-full bg-cyber-darkest border-2 border-cyber-neon flex items-center justify-center z-10">
                  <div className="w-2 h-2 bg-cyber-neon rounded-full" />
                </div>
                <div className="text-cyber-neon font-mono text-sm mb-1">{item.time}</div>
                <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                <p className="text-white/50">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section className="relative py-32 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold mb-16">Organized & Supported By</h2>
          
          <div className="mb-20">
            <div className="inline-block p-8 bg-white/5 rounded-3xl border border-white/10 hover:border-cyber-neon/30 transition-colors group">
              <div className="flex flex-col items-center gap-4">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center overflow-hidden">
                  <img src="https://picsum.photos/seed/gdg/200/200" alt="GDG Algiers" className="w-12 h-12 object-contain" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h4 className="font-bold text-xl">GDG Algiers</h4>
                  <p className="text-xs text-white/40 uppercase tracking-widest font-bold">Lead Organizer</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white/5 rounded-2xl p-8 border border-white/10 flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-pointer">
                <div className="text-white/20 font-bold text-2xl tracking-tighter">SPONSOR {i}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-extrabold mb-4">Frequently Asked Questions</h2>
            <p className="text-white/40">Got questions? We have answers.</p>
          </div>
          <div className="space-y-4">
            <FAQItem 
              question="Who can participate in GCPC?" 
              answer="The contest is open to all university students and young developers in Algeria. You must form a team of exactly 3 members." 
            />
            <FAQItem 
              question="What programming languages are supported?" 
              answer="We support C, C++, Java, Python 3, and Go. All solutions are judged automatically via the DomJudge platform." 
            />
            <FAQItem 
              question="Is there a registration fee?" 
              answer="Registration details vary by year, but we strive to keep it accessible for all students. Check the registration page for current details." 
            />
            <FAQItem 
              question="How are the winners determined?" 
              answer="We follow standard ICPC scoring rules: the team that solves the most problems wins. Ties are broken by total penalty time." 
            />
          </div>
          <div className="mt-16 text-center">
            <p className="text-white/40 mb-4">Still have questions?</p>
            <a href="mailto:support@gdgalgiers.com" className="text-cyber-neon font-bold hover:underline flex items-center justify-center gap-2">
              Contact Support <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-cyber-neon rounded flex items-center justify-center">
                <span className="text-cyber-darkest font-extrabold text-sm">G</span>
              </div>
              <span className="font-bold tracking-tighter">GCPC ALGIERS</span>
            </div>
            <p className="text-white/30 text-sm">© 2026 GDG Algiers. All rights reserved.</p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-white/40 hover:text-cyber-neon transition-colors"><Github className="w-5 h-5" /></a>
            <a href="#" className="text-white/40 hover:text-cyber-neon transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="text-white/40 hover:text-cyber-neon transition-colors"><Globe className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
