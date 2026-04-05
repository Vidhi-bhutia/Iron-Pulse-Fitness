import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'motion/react';
import { 
  Dumbbell, 
  Users, 
  Trophy, 
  Calendar, 
  CheckCircle2, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Twitter, 
  ChevronRight,
  Menu,
  X,
  ArrowRight
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Membership', href: '#membership' },
    { name: 'Trainers', href: '#trainers' },
    { name: 'Schedule', href: '#schedule' },
    { name: 'Transformations', href: '#transformations' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-300",
      isScrolled ? "bg-black/90 backdrop-blur-md py-4 border-b border-white/10" : "bg-transparent py-6"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-red rounded-lg flex items-center justify-center">
            <Dumbbell className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-display font-extrabold tracking-tighter text-white">
            IRON<span className="text-brand-red">PULSE</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-brand-red transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-brand-red hover:bg-brand-red/90 text-white px-6 py-2 rounded-full font-bold text-sm transition-all transform hover:scale-105">
            JOIN NOW
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="block text-lg font-medium text-gray-300 hover:text-brand-red"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="w-full bg-brand-red text-white py-3 rounded-xl font-bold">
                JOIN NOW
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Gym Background"
          className="w-full h-full object-cover opacity-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 bg-brand-red/20 border border-brand-red/30 rounded-full text-brand-red text-sm font-bold tracking-widest uppercase mb-6">
            Baner's Elite Fitness Hub
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-black text-white leading-[0.9] tracking-tighter mb-8 italic">
            STRONGER<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-orange">EVERY DAY</span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-10">
            Unleash your potential with world-class trainers, cutting-edge equipment, and a community that pushes you to be your best.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-brand-red hover:bg-brand-red/90 text-white px-10 py-4 rounded-full font-black text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2">
              START FREE TRIAL <ArrowRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white px-10 py-4 rounded-full font-black text-lg transition-all backdrop-blur-sm">
              VIEW PLANS
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/30 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

const Counter = ({ value, label, icon: Icon }: { value: number, label: string, icon: any }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center p-8 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
      <div className="w-12 h-12 bg-brand-red/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <Icon className="text-brand-red w-6 h-6" />
      </div>
      <div className="text-4xl md:text-5xl font-display font-black text-white mb-2">
        {count}+
      </div>
      <div className="text-gray-400 font-bold uppercase tracking-widest text-xs">
        {label}
      </div>
    </div>
  );
};

const Stats = () => {
  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-6">
        <Counter value={1500} label="Active Members" icon={Users} />
        <Counter value={50} label="Expert Trainers" icon={Dumbbell} />
        <Counter value={200} label="Success Stories" icon={Trophy} />
        <Counter value={30} label="Weekly Classes" icon={Calendar} />
      </div>
    </section>
  );
};

const Membership = () => {
  const plans = [
    {
      name: "Basic",
      price: "1,999",
      period: "month",
      features: ["Gym Access", "Locker Room", "Standard Equipment", "Free Parking"],
      highlight: false
    },
    {
      name: "Pro",
      price: "3,499",
      period: "month",
      features: ["All Basic Features", "Group Classes", "Nutrition Guide", "Sauna Access", "1 PT Session/mo"],
      highlight: true
    },
    {
      name: "Personal",
      price: "5,999",
      period: "month",
      features: ["All Pro Features", "Dedicated Trainer", "Custom Workout Plan", "Body Tracking", "Priority Support"],
      highlight: false
    }
  ];

  return (
    <section id="membership" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-4 tracking-tighter italic">
          CHOOSE YOUR <span className="text-brand-red">POWER</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Flexible plans designed to fit your lifestyle and fitness goals. No hidden fees, just results.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        {plans.map((plan, idx) => (
          <motion.div 
            key={plan.name}
            whileHover={{ y: -10 }}
            className={cn(
              "relative p-8 rounded-3xl border transition-all",
              plan.highlight 
                ? "bg-brand-red border-brand-red shadow-2xl shadow-brand-red/20" 
                : "bg-zinc-900 border-white/10"
            )}
          >
            {plan.highlight && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-brand-red text-xs font-black px-4 py-1 rounded-full uppercase tracking-widest">
                Most Popular
              </div>
            )}
            <h3 className={cn("text-2xl font-black mb-2", plan.highlight ? "text-white" : "text-white")}>
              {plan.name}
            </h3>
            <div className="flex items-baseline gap-1 mb-8">
              <span className={cn("text-4xl font-display font-black", plan.highlight ? "text-white" : "text-white")}>
                ₹{plan.price}
              </span>
              <span className={cn("text-sm font-bold", plan.highlight ? "text-white/70" : "text-gray-500")}>
                /{plan.period}
              </span>
            </div>
            <ul className="space-y-4 mb-10">
              {plan.features.map(feature => (
                <li key={feature} className="flex items-center gap-3">
                  <CheckCircle2 className={cn("w-5 h-5", plan.highlight ? "text-white" : "text-brand-red")} />
                  <span className={cn("text-sm font-medium", plan.highlight ? "text-white/90" : "text-gray-300")}>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
            <button className={cn(
              "w-full py-4 rounded-xl font-black transition-all",
              plan.highlight 
                ? "bg-white text-brand-red hover:bg-gray-100" 
                : "bg-brand-red text-white hover:bg-brand-red/90"
            )}>
              SELECT PLAN
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Trainers = () => {
  const trainers = [
    {
      name: "Vikram Singh",
      role: "Strength Coach",
      image: "https://images.unsplash.com/photo-1567013127542-490d757e51fe?q=80&w=1974&auto=format&fit=crop",
      expertise: "Powerlifting"
    },
    {
      name: "Ananya Rao",
      role: "Yoga Expert",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop",
      expertise: "Flexibility"
    },
    {
      name: "Rohan Mehra",
      role: "HIIT Specialist",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
      expertise: "Fat Loss"
    }
  ];

  return (
    <section id="trainers" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-4 tracking-tighter italic">
            MEET THE <span className="text-brand-red">ELITE</span>
          </h2>
          <p className="text-gray-400">
            Our trainers are more than just coaches; they are mentors dedicated to your transformation.
          </p>
        </div>
        <button className="text-brand-red font-black flex items-center gap-2 hover:gap-4 transition-all">
          VIEW ALL TRAINERS <ChevronRight />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        {trainers.map((trainer) => (
          <div key={trainer.name} className="group relative overflow-hidden rounded-3xl aspect-[4/5]">
            <img 
              src={trainer.image} 
              alt={trainer.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-0 left-0 w-full p-8">
              <div className="text-brand-red font-black text-xs uppercase tracking-widest mb-1">
                {trainer.role}
              </div>
              <h3 className="text-2xl font-black text-white mb-2">
                {trainer.name}
              </h3>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <span className="w-2 h-2 bg-brand-red rounded-full" />
                {trainer.expertise}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Schedule = () => {
  const classes = [
    { time: "06:00 AM", name: "Morning HIIT", trainer: "Rohan", type: "Cardio" },
    { time: "08:00 AM", name: "Power Yoga", trainer: "Ananya", type: "Flexibility" },
    { time: "10:00 AM", name: "Strength Training", trainer: "Vikram", type: "Strength" },
    { time: "05:00 PM", name: "CrossFit", trainer: "Rohan", type: "Functional" },
    { time: "07:00 PM", name: "Body Pump", trainer: "Vikram", type: "Strength" },
  ];

  return (
    <section id="schedule" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-8 tracking-tighter italic">
            WEEKLY <span className="text-brand-red">SCHEDULE</span>
          </h2>
          <div className="space-y-4">
            {classes.map((item, idx) => (
              <div 
                key={idx}
                className="flex items-center justify-between p-6 bg-zinc-900 rounded-2xl border border-white/5 hover:border-brand-red/30 transition-all group"
              >
                <div className="flex items-center gap-6">
                  <div className="text-brand-red font-black text-lg">{item.time}</div>
                  <div>
                    <div className="text-white font-bold text-xl">{item.name}</div>
                    <div className="text-gray-500 text-sm">with {item.trainer}</div>
                  </div>
                </div>
                <div className="hidden sm:block px-4 py-1 bg-white/5 rounded-full text-xs font-bold text-gray-400 group-hover:bg-brand-red group-hover:text-white transition-colors">
                  {item.type}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="aspect-square rounded-3xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" 
              alt="Gym Class"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 bg-brand-red p-10 rounded-3xl hidden md:block">
            <div className="text-5xl font-display font-black text-white mb-2">100%</div>
            <div className="text-white/80 font-bold uppercase tracking-widest text-xs">Energy Guaranteed</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Transformations = () => {
  const stories = [
    {
      name: "Saurabh K.",
      result: "Lost 15kg in 4 Months",
      image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop",
      quote: "Iron Pulse changed my life. The trainers are incredible!"
    },
    {
      name: "Priya M.",
      result: "Gained 5kg Muscle",
      image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop",
      quote: "Best gym in Baner. The community is so supportive."
    }
  ];

  return (
    <section id="transformations" className="py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-4 tracking-tighter italic">
          REAL <span className="text-brand-red">RESULTS</span>
        </h2>
        <p className="text-gray-400">See how our members are crushing their goals.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8">
        {stories.map((story) => (
          <div key={story.name} className="bg-zinc-900 rounded-3xl overflow-hidden flex flex-col sm:flex-row">
            <div className="sm:w-1/2 h-64 sm:h-auto">
              <img 
                src={story.image} 
                alt={story.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="sm:w-1/2 p-8 flex flex-col justify-center">
              <div className="text-brand-red font-black text-xl mb-2">{story.result}</div>
              <h3 className="text-white font-bold text-lg mb-4">{story.name}</h3>
              <p className="text-gray-400 italic mb-6">"{story.quote}"</p>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(i => (
                  <Trophy key={i} className="w-4 h-4 text-brand-orange" />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-8 tracking-tighter italic">
            GET IN <span className="text-brand-red">TOUCH</span>
          </h2>
          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-brand-red/20 rounded-2xl flex items-center justify-center shrink-0">
                <MapPin className="text-brand-red w-6 h-6" />
              </div>
              <div>
                <div className="text-white font-bold text-xl mb-1">Location</div>
                <p className="text-gray-400">Iron Pulse Fitness, 4th Floor, Baner Road, Near Balewadi High Street, Baner, Pune, Maharashtra 411045</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-brand-red/20 rounded-2xl flex items-center justify-center shrink-0">
                <Phone className="text-brand-red w-6 h-6" />
              </div>
              <div>
                <div className="text-white font-bold text-xl mb-1">Phone</div>
                <p className="text-gray-400">+91 97654 32109</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-brand-red/20 rounded-2xl flex items-center justify-center shrink-0">
                <Mail className="text-brand-red w-6 h-6" />
              </div>
              <div>
                <div className="text-white font-bold text-xl mb-1">Email</div>
                <p className="text-gray-400">ironpulsefitness@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-zinc-900 p-8 md:p-12 rounded-3xl border border-white/5">
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Full Name</label>
                <input type="text" className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-red outline-none transition-colors" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Phone</label>
                <input type="tel" className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-red outline-none transition-colors" placeholder="+91 00000 00000" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Interested In</label>
              <select className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-red outline-none transition-colors appearance-none">
                <option>General Membership</option>
                <option>Personal Training</option>
                <option>Free Trial</option>
                <option>Group Classes</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Message</label>
              <textarea rows={4} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-red outline-none transition-colors" placeholder="Tell us about your goals..."></textarea>
            </div>
            <button className="w-full bg-brand-red text-white py-4 rounded-xl font-black text-lg hover:bg-brand-red/90 transition-all">
              SEND MESSAGE
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-brand-red rounded-lg flex items-center justify-center">
              <Dumbbell className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-display font-extrabold tracking-tighter text-white">
              IRON<span className="text-brand-red">PULSE</span>
            </span>
          </div>
          <p className="text-gray-500 max-w-sm mb-8">
            The ultimate fitness destination in Baner. We provide the tools, you provide the pulse. Let's build a stronger you together.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:bg-brand-red hover:text-white transition-all">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:bg-brand-red hover:text-white transition-all">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:bg-brand-red hover:text-white transition-all">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
        <div>
          <h4 className="text-white font-black uppercase tracking-widest text-sm mb-6">Quick Links</h4>
          <ul className="space-y-4">
            <li><a href="#" className="text-gray-500 hover:text-brand-red transition-colors">About Us</a></li>
            <li><a href="#membership" className="text-gray-500 hover:text-brand-red transition-colors">Membership</a></li>
            <li><a href="#trainers" className="text-gray-500 hover:text-brand-red transition-colors">Trainers</a></li>
            <li><a href="#schedule" className="text-gray-500 hover:text-brand-red transition-colors">Schedule</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-black uppercase tracking-widest text-sm mb-6">Opening Hours</h4>
          <ul className="space-y-4">
            <li className="flex justify-between text-sm">
              <span className="text-gray-500">Mon - Fri</span>
              <span className="text-white font-bold">05:00 - 23:00</span>
            </li>
            <li className="flex justify-between text-sm">
              <span className="text-gray-500">Saturday</span>
              <span className="text-white font-bold">06:00 - 21:00</span>
            </li>
            <li className="flex justify-between text-sm">
              <span className="text-gray-500">Sunday</span>
              <span className="text-white font-bold">08:00 - 14:00</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 pt-10 border-t border-white/5 text-center">
        <p className="text-gray-600 text-xs">
          © {new Date().getFullYear()} Iron Pulse Fitness. All rights reserved. Designed for Baner's finest.
        </p>
      </div>
    </footer>
  );
};

const StickyCTA = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-8 right-8 z-40 hidden md:block"
        >
          <button className="bg-brand-red text-white px-8 py-4 rounded-full font-black shadow-2xl shadow-brand-red/40 hover:scale-105 transition-transform flex items-center gap-2">
            JOIN NOW <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-black font-sans selection:bg-brand-red selection:text-white">
      <Navbar />
      <Hero />
      <Stats />
      <Membership />
      <Trainers />
      <Schedule />
      <Transformations />
      <Contact />
      <Footer />
      <StickyCTA />
    </div>
  );
}
