import { motion } from "motion/react";
import { ArrowRight, Cpu, Gauge, Gem, Award, Scissors, Play, Instagram, Youtube, Twitter } from "lucide-react";
import { useState, useEffect } from "react";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 py-4 px-6 md:px-12 flex justify-between items-center ${isScrolled ? 'bg-black/90 backdrop-blur-md py-3 border-b border-white/5' : 'bg-transparent'}`}>
      <div className="text-2xl font-heading font-black tracking-[0.2em] uppercase text-white cursor-pointer">
        REVENANT<span className="text-brand-red">.</span>
      </div>
      <div className="hidden md:flex gap-8 text-sm font-heading font-bold tracking-widest text-gray-300">
        <a href="#models" className="hover:text-brand-red transition">Models</a>
        <a href="#engineering" className="hover:text-brand-red transition">Engineering</a>
        <a href="#bespoke" className="hover:text-brand-red transition">Bespoke</a>
        <a href="#experience" className="hover:text-brand-red transition">Experience</a>
      </div>
      <button className="hidden md:inline-block bg-brand-red hover:bg-brand-red-hover text-white text-xs font-heading font-bold uppercase tracking-widest py-3 px-6 rounded-sm transition-all hover:shadow-[0_0_20px_rgba(185,28,28,0.4)]">
        Inquire Now
      </button>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center text-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transition-transform duration-[10s] ease-linear"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=2000&auto=format&fit=crop')",
          animation: "slowZoom 20s infinite alternate"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-[#050505]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 px-4 mt-20 max-w-5xl mx-auto"
      >
        <h2 className="text-brand-red font-heading font-bold tracking-[0.3em] text-sm md:text-md uppercase mb-4">The Pinnacle of Automotive Tuning</h2>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black uppercase tracking-tighter leading-none mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">
          Unleash Absolute <br/> Power
        </h1>
        <p className="text-lg md:text-xl font-sans text-gray-300 font-light mb-10 max-w-2xl mx-auto">
          Masterpiece engineering. Extreme performance. Uncompromising luxury. Built exclusively for those who demand the extraordinary.
        </p>
        
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <button className="bg-brand-red hover:bg-brand-red-hover text-white font-heading font-bold py-4 px-10 rounded-sm uppercase tracking-widest transition-all duration-300 w-full md:w-auto hover:shadow-[0_0_20px_rgba(185,28,28,0.6)]">
            Explore Models
          </button>
          <button className="border border-white/30 hover:border-white text-white font-heading font-bold py-4 px-10 rounded-sm uppercase tracking-widest transition-all duration-300 w-full md:w-auto bg-black/30 backdrop-blur-sm">
            Build Your Beast
          </button>
        </div>
      </motion.div>

      <div className="absolute bottom-0 w-full border-t border-white/10 bg-black/50 backdrop-blur-md py-6 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-around text-center">
          {[
            { val: "45+", label: "Years Expertise" },
            { val: "900+ HP", label: "Peak Performance" },
            { val: "1 of 1", label: "Exclusivity" },
            { val: "German", label: "Engineering" }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
            >
              <h4 className="text-2xl font-heading font-bold text-white">{stat.val}</h4>
              <p className="text-xs font-heading tracking-widest text-gray-400 uppercase">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes slowZoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
      `}</style>
    </section>
  );
};

const FeaturedModels = () => {
  const models = [
    {
      name: "Revenant G-900",
      series: "STEALTH EDITION",
      img: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=800&auto=format&fit=crop",
      hp: "900 HP",
      zeroToHundred: "3.2s",
      desc: "The ultimate luxury off-roader turned hyper-SUV. Aerospace-grade carbon widebody and untamed V8 power.",
      limited: true
    },
    {
      name: "Revenant GT-850",
      series: "APEX SERIES",
      img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=800&auto=format&fit=crop",
      hp: "850 HP",
      zeroToHundred: "2.8s",
      desc: "A 4-door coupe engineered to outrun supercars while enveloping you in bespoke leather and carbon fiber."
    },
    {
      name: "Revenant S-800",
      series: "EXECUTIVE",
      img: "https://images.unsplash.com/photo-1520031441872-265e4ff70366?q=80&w=800&auto=format&fit=crop",
      hp: "800 HP",
      zeroToHundred: "3.0s",
      desc: "First-class travel meets track-level performance. The ultimate sleeper limousine for the elite."
    }
  ];

  return (
    <section id="models" className="py-32 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-heading font-black uppercase tracking-tight mb-4 text-white">Apex Predators</h2>
          <div className="h-1 w-16 bg-brand-red mx-auto mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto font-sans">Handcrafted machines built to dominate the asphalt. Discover our latest limited-edition masterpieces.</p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {models.map((model, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className="bg-brand-gray rounded-sm overflow-hidden group border border-white/5"
          >
            <div className="h-64 overflow-hidden relative">
              <img 
                src={model.img} 
                alt={model.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              {model.limited && (
                <div className="absolute top-4 right-4 bg-brand-red text-white text-[10px] font-heading font-bold py-1 px-3 uppercase tracking-widest">Limited</div>
              )}
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-heading font-bold uppercase mb-1">{model.name}</h3>
              <p className="text-brand-red text-sm font-heading tracking-widest mb-4">{model.series}</p>
              <div className="grid grid-cols-2 gap-4 mb-6 border-y border-white/10 py-4">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Power</p>
                  <p className="text-lg font-heading font-bold">{model.hp}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">0-100 km/h</p>
                  <p className="text-lg font-heading font-bold">{model.zeroToHundred}</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-6 line-clamp-2">{model.desc}</p>
              <button className="inline-flex items-center text-sm font-heading font-bold uppercase tracking-widest text-white group-hover:text-brand-red transition">
                View Details <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Engineering = () => {
  return (
    <section id="engineering" className="py-32 bg-brand-dark bg-carbon relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-brand-red font-heading font-bold tracking-[0.3em] text-sm uppercase mb-3">German Engineering</h2>
          <h3 className="text-4xl md:text-5xl font-heading font-black uppercase tracking-tight mb-6 text-white leading-tight">
            Defying the Laws of Physics
          </h3>
          <p className="text-gray-400 font-sans mb-10 text-lg leading-relaxed">
            We don't just tune engines; we re-engineer them from the ground up. Forged internals, high-flow twin turbos, and master-calibrated ECUs deliver violence mapped to perfection.
          </p>

          <div className="space-y-6">
            {[
              { label: "Peak Torque", val: "1,250 Nm", percent: "95%" },
              { label: "Aerodynamic Downforce", val: "+ 40%", percent: "85%" },
              { label: "Top Speed", val: "330+ km/h", percent: "90%" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-heading uppercase tracking-widest font-bold">{stat.label}</span>
                  <span className="text-sm font-heading text-brand-red font-bold">{stat.val}</span>
                </div>
                <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: stat.percent }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="bg-gradient-to-r from-red-800 to-brand-red h-2 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <img 
            src="https://images.unsplash.com/photo-1486262715619-67081010ddbe?q=80&w=1000&auto=format&fit=crop" 
            alt="Engine Bay" 
            className="w-full h-auto rounded-sm grayscale hover:grayscale-0 transition duration-700 shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-white/10"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-10 -left-10 bg-black border border-white/10 p-6 shadow-2xl hidden md:block">
            <Cpu className="w-8 h-8 text-brand-red mb-3" />
            <h4 className="font-heading font-black uppercase text-xl">ECU Mastery</h4>
            <p className="text-xs text-gray-500 tracking-widest uppercase">Proprietary Software</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Bespoke = () => {
  const options = [
    { icon: <Play className="rotate-90" />, title: "Signature Paint", desc: "Matte, Metallic, or Carbon finishes." },
    { icon: <Award />, title: "Forged Monoblock", desc: "22\" to 24\" ultra-lightweight wheels." },
    { icon: <Scissors />, title: "Aero Kits", desc: "Wind-tunnel tested carbon fiber." },
    { icon: <Gem />, title: "Fine Leather", desc: "Quilted, hand-stitched interiors." }
  ];

  return (
    <section id="bespoke" className="py-32 bg-[#050505] border-t border-b border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-red/5 to-transparent" />
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-sm text-brand-red font-heading font-bold uppercase tracking-[0.3em] mb-4">The Atelier</h2>
          <h3 className="text-4xl md:text-5xl font-heading font-black uppercase tracking-tight mb-8">Bespoke Craftsmanship.<br/>Your Rules.</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
            {options.map((opt, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.02 }}
                className="border border-white/10 bg-black/50 p-8 hover:bg-brand-red hover:border-brand-red transition-all duration-300 group cursor-pointer rounded-sm"
              >
                <div className="text-3xl text-gray-400 group-hover:text-white mb-4 transition inline-block">
                  {opt.icon}
                </div>
                <h4 className="font-heading font-bold uppercase tracking-wider mb-2">{opt.title}</h4>
                <p className="text-xs text-gray-500 group-hover:text-white/80 font-sans">{opt.desc}</p>
              </motion.div>
            ))}
          </div>

          <button className="bg-transparent border border-brand-red text-brand-red hover:bg-brand-red hover:text-white font-heading font-bold py-4 px-12 rounded-sm uppercase tracking-widest transition-all duration-300">
            Start Custom Build
          </button>
        </motion.div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const benefits = [
    { icon: <Award className="w-8 h-8 text-brand-red" />, title: "Exclusive Tuning", desc: "No mass production. Every vehicle is individually tuned for maximum output." },
    { icon: <Gem className="w-8 h-8 text-brand-red" />, title: "Limited Editions", desc: "Own a piece of rarity. Our signature series are strictly limited in production numbers." },
    { icon: <Scissors className="w-8 h-8 text-brand-red" />, title: "Mastercrafted", desc: "Cabins swathed in the finest leathers, Alcantara, and raw carbon fiber details." },
    { icon: <Gauge className="w-8 h-8 text-brand-red" />, title: "Apex Performance", desc: "Warp-speed acceleration combined with track-ready handling and braking." }
  ];

  return (
    <section className="py-32 bg-brand-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-3xl md:text-4xl font-heading font-black uppercase tracking-tight mb-4">The Revenant Standard</h3>
          <div className="h-1 w-16 bg-brand-red mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {benefits.map((benefit, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="w-20 h-20 mx-auto bg-black border border-white/10 flex items-center justify-center rounded-full mb-6">
                {benefit.icon}
              </div>
              <h4 className="font-heading font-bold uppercase tracking-widest mb-3">{benefit.title}</h4>
              <p className="text-sm text-gray-400 font-sans">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-32 bg-[#050505]">
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto px-6 text-center"
      >
        <span className="text-5xl text-brand-red/30 mb-8 block font-serif">"</span>
        <h3 className="text-2xl md:text-4xl font-heading font-light italic leading-relaxed mb-10 text-gray-300">
          "A Revenant vehicle isn't just driven. It is unleashed. The sheer violence of the acceleration combined with the absolute serenity of the cabin is a paradox only they could engineer."
        </h3>
        <p className="font-heading font-bold uppercase tracking-widest text-white">Alexander V.</p>
        <p className="text-xs text-brand-red uppercase tracking-widest mt-1">Revenant G-900 Owner</p>
      </motion.div>
    </section>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="relative h-[600px] w-full flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=80&w=2000&auto=format&fit=crop')" }}
      />
      <div className="absolute inset-0 bg-black/60" />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative z-10 text-center"
      >
        <button className="inline-flex items-center justify-center w-24 h-24 bg-brand-red/90 rounded-full hover:bg-brand-red transition-all duration-300 mb-8 hover:shadow-[0_0_30px_rgba(185,28,28,0.6)] group">
          <Play className="w-8 h-8 text-white ml-1 group-hover:scale-110 transition fill-current" />
        </button>
        <h2 className="text-5xl font-heading font-black uppercase tracking-widest text-white">Feel The Roar</h2>
        <p className="text-gray-300 mt-4 font-sans tracking-wide">Watch the documentary of our 1000HP build.</p>
      </motion.div>
    </section>
  );
};

const CTA = () => {
  return (
    <section id="contact" className="py-32 bg-gradient-to-br from-[#1a0505] to-black border-t border-brand-red/20 relative overflow-hidden">
      <div className="absolute top-0 right-0 opacity-10 pointer-events-none translate-x-1/3 -translate-y-1/4">
        <svg width="600" height="600" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="40" stroke="white" strokeWidth="0.5" strokeDasharray="2 2"/>
          <circle cx="50" cy="50" r="30" stroke="white" strokeWidth="0.5" strokeDasharray="2 2"/>
          <path d="M50 0 V100 M0 50 H100" stroke="white" strokeWidth="0.5"/>
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-heading font-black uppercase tracking-tight mb-6 text-white">Own The Extraordinary</h2>
          <p className="text-lg text-gray-400 font-sans mb-12">Production slots are strictly limited. Contact our concierge to discuss your bespoke requirements and secure your allocation.</p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-brand-red hover:bg-brand-red-hover text-white font-heading font-bold py-5 px-12 rounded-sm uppercase tracking-widest transition-all duration-300 hover:shadow-[0_0_30px_rgba(185,28,28,0.4)]">
              Request Consultation
            </button>
            <button className="border border-gray-600 hover:border-white text-white font-heading font-bold py-5 px-12 rounded-sm uppercase tracking-widest transition-all duration-300 bg-black/50">
              Contact Us
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <div className="text-2xl font-heading font-black tracking-[0.2em] uppercase text-white mb-4">
            REVENANT<span className="text-brand-red">.</span>
          </div>
          <p className="text-gray-500 text-sm font-sans mb-6">Engineered in Germany. Feared globally. The absolute pinnacle of automotive tuning and luxury.</p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-400 hover:text-white transition"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition"><Youtube className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>

        <div>
          <h5 className="text-white font-heading font-bold uppercase tracking-widest mb-6 text-sm">Models</h5>
          <ul className="space-y-3 text-gray-500 text-sm font-sans">
            <li><a href="#" className="hover:text-brand-red transition">Revenant G-900</a></li>
            <li><a href="#" className="hover:text-brand-red transition">Revenant GT-850</a></li>
            <li><a href="#" className="hover:text-brand-red transition">Revenant S-800</a></li>
            <li><a href="#" className="hover:text-brand-red transition">Legacy Models</a></li>
          </ul>
        </div>
        
        <div>
          <h5 className="text-white font-heading font-bold uppercase tracking-widest mb-6 text-sm">Company</h5>
          <ul className="space-y-3 text-gray-500 text-sm font-sans">
            <li><a href="#" className="hover:text-brand-red transition">About Us</a></li>
            <li><a href="#" className="hover:text-brand-red transition">Engineering</a></li>
            <li><a href="#" className="hover:text-brand-red transition">News & Press</a></li>
            <li><a href="#" className="hover:text-brand-red transition">Careers</a></li>
          </ul>
        </div>

        <div>
          <h5 className="text-white font-heading font-bold uppercase tracking-widest mb-6 text-sm">Inner Circle</h5>
          <p className="text-gray-500 text-sm font-sans mb-4">Subscribe for exclusive releases and private event invitations.</p>
          <form className="flex flex-col gap-3">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="bg-gray-900 border border-white/10 text-white text-sm px-4 py-3 outline-none focus:border-brand-red transition rounded-sm"
            />
            <button type="button" className="bg-brand-red hover:bg-brand-red-hover text-white text-sm font-heading font-bold uppercase tracking-widest py-3 rounded-sm transition">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 font-sans">
        <p>&copy; 2024 Revenant Automotive Tuning. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition">Privacy Policy</a>
          <a href="#" className="hover:text-white transition">Terms of Service</a>
          <a href="#" className="hover:text-white transition">Legal Notice</a>
        </div>
      </div>
    </footer>
  );
};

export default function RevenantSite() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedModels />
      <Engineering />
      <Bespoke />
      <WhyChooseUs />
      <Testimonials />
      <Experience />
      <CTA />
      <Footer />
    </div>
  );
}
