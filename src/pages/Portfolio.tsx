import React, { useState, useEffect } from 'react';
import { motion, useScroll, AnimatePresence, useInView } from 'motion/react';
import { Github, Linkedin, Mail, ArrowRight, Code, Globe, Zap, Layers, Moon, Sun, Award, ExternalLink, Briefcase, MonitorSmartphone, Server, PenTool, GraduationCap, Lock, FileText, Terminal, Database, Cpu, Coffee, Users, Star } from 'lucide-react';
import { db, isFirebaseConfigured } from '../lib/firebase';
import { collection, onSnapshot, doc, setDoc, increment, addDoc } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import Chatbot from '../components/Chatbot';

const InitialLoader = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 1500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[999] bg-[#fbfbfd] dark:bg-[#0a0a0a] flex items-center justify-center"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-7xl md:text-9xl font-black text-[#1d1d1f] dark:text-white tracking-tighter"
      >
        S
      </motion.div>
    </motion.div>
  );
};

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div 
      className="fixed top-0 left-0 right-0 h-1 bg-blue-600 origin-left z-[100]"
      style={{ scaleX: scrollYProgress }}
    />
  );
};

const FloatingNav = ({ isDark, toggleDark }: { isDark: boolean, toggleDark: () => void }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${scrolled ? 'w-[90%] md:w-[700px]' : 'w-full max-w-7xl px-6 md:px-12'}`}
    >
      <div className={`flex justify-between items-center transition-all duration-500 ${scrolled ? 'bg-white/80 dark:bg-[#1d1d1f]/80 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border border-gray-200 dark:border-white/10' : 'py-2'}`}>
        <a href="#" className="text-xl font-bold tracking-tight text-[#1d1d1f] dark:text-white">Sanjarbek.</a>
        <div className="hidden md:flex space-x-8 text-sm font-medium text-[#86868b] dark:text-gray-400">
          <a href="#about" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">Men haqimda</a>
          <a href="#skills" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">Ko'nikmalar</a>
          <a href="#projects" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">Loyihalar</a>
          <Link to="/cv-builder" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors flex items-center gap-1"><FileText size={14}/> CV Builder</Link>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={toggleDark} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-[#1d1d1f] dark:text-white transition-colors">
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link to="/login" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-400 hover:text-[#1d1d1f] dark:hover:text-white transition-colors" title="Admin Panel">
            <Lock size={18} />
          </Link>
          <a href="#contact" className="text-sm font-medium bg-[#1d1d1f] dark:bg-white text-white dark:text-[#1d1d1f] px-5 py-2.5 rounded-full hover:scale-105 transition-transform flex items-center gap-2">
            Aloqa <span className="hidden sm:inline">qilish</span>
          </a>
        </div>
      </div>
    </motion.nav>
  );
};

const Hero = () => {
  const words = ["Veb ilovalar", "Telegram Botlar", "SaaS platformalar", "Murakkab tizimlar"];
  const [index, setIndex] = useState(0);
  const [heroImage, setHeroImage] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isFirebaseConfigured && db) {
      const unsub = onSnapshot(doc(db, 'settings', 'hero'), (docSnap) => {
        if (docSnap.exists() && docSnap.data().image) {
          setHeroImage(docSnap.data().image);
        } else {
          setHeroImage(null);
        }
      });
      return () => unsub();
    }
  }, []);

  return (
    <section className="relative pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto min-h-screen flex items-center overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern dark:opacity-10 opacity-60 -z-10"></div>
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-blue-500/20 dark:bg-blue-600/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-purple-500/20 dark:bg-purple-600/20 rounded-full blur-[120px] -z-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
      
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start text-left lg:-mt-20"
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/80 dark:bg-[#1d1d1f]/80 backdrop-blur-md border border-gray-200/50 dark:border-white/10 shadow-lg shadow-black/5 mb-8 text-sm font-semibold text-[#86868b] dark:text-gray-300 cursor-pointer"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            Yangi loyihalar uchun ochiqman
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter text-[#1d1d1f] dark:text-white mb-6 leading-[1.1] w-full">
            Men zamonaviy <br className="hidden sm:block"/>
            <span className="inline-block relative min-w-[280px] sm:min-w-[350px] md:min-w-[450px] lg:min-w-[500px] h-[1.2em] align-bottom">
              <AnimatePresence mode="wait">
                <motion.span
                  key={index}
                  initial={{ y: 40, opacity: 0, rotateX: -90 }}
                  animate={{ y: 0, opacity: 1, rotateX: 0 }}
                  exit={{ y: -40, opacity: 0, rotateX: 90 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 absolute left-0 top-0 whitespace-nowrap"
                >
                  {words[index]}
                </motion.span>
              </AnimatePresence>
            </span>
            <br/> yarataman.
          </h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg sm:text-xl md:text-2xl font-medium tracking-tight text-[#86868b] dark:text-gray-400 mb-10 max-w-xl leading-relaxed"
          >
            Salom, men Sanjarbek. Dizayn va kodni birlashtirib, foydalanuvchilarga unutilmas raqamli tajriba taqdim etaman.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <a href="#projects" className="group relative overflow-hidden bg-[#1d1d1f] dark:bg-white text-white dark:text-[#1d1d1f] px-8 py-4 rounded-full font-semibold transition-all hover:shadow-2xl hover:shadow-blue-500/20 flex items-center gap-2 w-full sm:w-auto justify-center">
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
              <span className="relative z-10 flex items-center gap-2 group-hover:text-white transition-colors">
                Loyihalarni ko'rish 
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            <a href="#contact" className="group bg-white/80 dark:bg-[#1d1d1f]/80 backdrop-blur-md text-[#1d1d1f] dark:text-white border border-gray-200 dark:border-white/10 px-8 py-4 rounded-full font-semibold hover:bg-gray-50 dark:hover:bg-white/10 transition-all flex items-center gap-2 w-full sm:w-auto justify-center hover:shadow-lg">
              Bog'lanish
            </a>
          </motion.div>
        </motion.div>

        {/* Right Content - Image */}
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[750px] rounded-3xl overflow-hidden shadow-2xl group lg:mt-24"
        >
          {heroImage ? (
            <>
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-purple-600/10 mix-blend-overlay z-10 group-hover:opacity-0 transition-opacity duration-700"></div>
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                src={heroImage} 
                alt="Profile" 
                className="w-full h-full object-cover" 
              />
            </>
          ) : (
            <div className="w-full h-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center">
              <span className="text-gray-400">Rasm yuklanmagan</span>
            </div>
          )}
        </motion.div>

      </div>
    </section>
  );
};

const TechStackMarquee = () => {
  const techs = [
    "React", "TypeScript", "Node.js", "Next.js", "Tailwind CSS", 
    "Firebase", "PostgreSQL", "MongoDB", "GraphQL", "Docker",
    "React Native", "Framer Motion", "Redux", "Express", "Git"
  ];

  return (
    <div className="py-10 bg-white dark:bg-[#121212] border-y border-gray-100 dark:border-white/5 overflow-hidden flex whitespace-nowrap">
      <motion.div 
        className="flex gap-8 items-center px-4"
        animate={{ x: [0, -1035] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
      >
        {[...techs, ...techs].map((tech, i) => (
          <div key={i} className="flex items-center gap-2 text-xl font-bold text-gray-300 dark:text-gray-700">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            {tech}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const AnimatedCounter = ({ value, label, icon: Icon }: { value: number, label: string, icon: any }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = value / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="flex flex-col items-center p-6 bg-white dark:bg-[#1d1d1f] rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm">
      <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-500 flex items-center justify-center mb-4">
        <Icon size={24} />
      </div>
      <h4 className="text-4xl font-bold text-[#1d1d1f] dark:text-white mb-2">{count}+</h4>
      <p className="text-sm font-medium text-[#86868b] dark:text-gray-400 uppercase tracking-wider">{label}</p>
    </div>
  );
};

const StatsSection = () => {
  return (
    <section className="py-20 px-6 md:px-12 bg-[#fbfbfd] dark:bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        <AnimatedCounter value={15} label="Loyihalar" icon={Briefcase} />
        <AnimatedCounter value={2} label="Mijozlar" icon={Users} />
        <AnimatedCounter value={120} label="Kofe stakanlari" icon={Coffee} />
        <AnimatedCounter value={5} label="Mukofotlar" icon={Award} />
      </div>
    </section>
  );
};

const BentoGrid = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-[#fbfbfd] dark:bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1d1d1f] dark:text-white">Men haqimda</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[240px]">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 md:row-span-2 bg-white dark:bg-[#1d1d1f] rounded-[2rem] p-10 shadow-sm border border-gray-100 dark:border-white/5 flex flex-col justify-between group hover:shadow-md transition-all"
          >
            <div>
              <Layers className="text-blue-500 mb-6" size={32} />
              <h3 className="text-2xl font-bold text-[#1d1d1f] dark:text-white mb-4">Sodda. Kreativ. Samarali.</h3>
              <p className="text-[#86868b] dark:text-gray-400 leading-relaxed text-lg">
                Dasturlash men uchun shunchaki kod yozish emas, balki insonlar hayotini yengillashtiruvchi vositalar yaratishdir. Har bir loyihada minimalizm va yuqori unumdorlikni birinchi o'ringa qo'yaman. Apple dizayn falsafasidan ilhomlangan holda, murakkab tizimlarni eng sodda ko'rinishga keltirishga harakat qilaman.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-1 md:row-span-1 bg-white dark:bg-[#1d1d1f] rounded-[2rem] p-8 shadow-sm border border-gray-100 dark:border-white/5 relative overflow-hidden group hover:shadow-md transition-all"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 dark:opacity-5 group-hover:scale-110 transition-transform duration-500 text-[#1d1d1f] dark:text-white">
              <Globe size={120} />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-500 mb-4">
                <Globe size={20} />
              </div>
              <div>
                <p className="text-sm text-[#86868b] dark:text-gray-400 font-medium mb-1">Joylashuv</p>
                <p className="text-xl font-bold text-[#1d1d1f] dark:text-white">Toshkent, UZ</p>
                <p className="text-sm text-[#86868b] dark:text-gray-400 mt-2 font-mono bg-gray-50 dark:bg-white/5 inline-block px-2 py-1 rounded-md">
                  {time.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-1 md:row-span-1 bg-[#1d1d1f] dark:bg-blue-600 rounded-[2rem] p-8 shadow-sm relative overflow-hidden group hover:shadow-md transition-all text-white"
          >
            <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
              <Zap size={140} />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-yellow-400 mb-4">
                <Zap size={20} />
              </div>
              <div>
                <p className="text-5xl font-bold mb-2">1+</p>
                <p className="text-gray-300 dark:text-blue-100 font-medium">Yillik tajriba</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-2 md:row-span-1 bg-white dark:bg-[#1d1d1f] rounded-[2rem] p-8 shadow-sm border border-gray-100 dark:border-white/5 flex items-center gap-6 group hover:shadow-md transition-all"
          >
            <div className="w-16 h-16 rounded-2xl bg-purple-50 dark:bg-purple-500/10 text-purple-500 flex items-center justify-center shrink-0">
              <Terminal size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#1d1d1f] dark:text-white mb-2">Toza Kod</h3>
              <p className="text-[#86868b] dark:text-gray-400">O'qilishi oson, kengaytirilishi qulay va xavfsiz kod yozish tamoyillariga qat'iy amal qilaman.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  const [services, setServices] = useState<any[]>([]);

  useEffect(() => {
    if (isFirebaseConfigured && db) {
      const unsub = onSnapshot(collection(db, 'services'), (snapshot) => {
        setServices(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      });
      return () => unsub();
    }
  }, []);

  if (services.length === 0) return null;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MonitorSmartphone': return <MonitorSmartphone size={32} />;
      case 'Server': return <Server size={32} />;
      case 'PenTool': return <PenTool size={32} />;
      default: return <Code size={32} />;
    }
  };

  return (
    <section id="services" className="py-24 px-6 md:px-12 bg-white dark:bg-[#121212]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1d1d1f] dark:text-white mb-4">Xizmatlar</h2>
          <p className="text-lg text-[#86868b] dark:text-gray-400 max-w-2xl mx-auto">Sizning biznesingiz uchun raqamli yechimlar</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#fbfbfd] dark:bg-[#1d1d1f] rounded-[2rem] p-8 border border-gray-100 dark:border-white/5 hover:shadow-lg transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {getIcon(service.icon)}
              </div>
              <h3 className="text-2xl font-bold text-[#1d1d1f] dark:text-white mb-4">{service.title}</h3>
              <p className="text-[#86868b] dark:text-gray-400 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ExperienceSection = () => {
  const [experiences, setExperiences] = useState<any[]>([]);

  useEffect(() => {
    if (isFirebaseConfigured && db) {
      const unsub = onSnapshot(collection(db, 'experiences'), (snapshot) => {
        setExperiences(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })).sort((a: any, b: any) => b.year - a.year));
      });
      return () => unsub();
    }
  }, []);

  if (experiences.length === 0) return null;

  return (
    <section id="experience" className="py-24 px-6 md:px-12 bg-[#fbfbfd] dark:bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold tracking-tight text-[#1d1d1f] dark:text-white mb-12 text-center">
          Tajriba
        </h2>
        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 dark:before:via-white/10 before:to-transparent">
          {experiences.map((exp, index) => (
            <div key={exp.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white dark:border-[#1d1d1f] bg-blue-50 dark:bg-blue-500/10 text-blue-500 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10">
                <Briefcase size={18} />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white dark:bg-[#1d1d1f] shadow-sm border border-gray-100 dark:border-white/5 hover:shadow-md transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                  <h3 className="font-bold text-lg text-[#1d1d1f] dark:text-white">{exp.role}</h3>
                  <span className="text-xs font-mono px-2 py-1 bg-gray-50 dark:bg-white/5 rounded-md text-[#86868b] dark:text-gray-400 whitespace-nowrap">
                    {exp.year}
                  </span>
                </div>
                <div className="text-blue-600 dark:text-blue-400 font-medium text-sm mb-4">{exp.company}</div>
                <p className="text-sm text-[#86868b] dark:text-gray-400 leading-relaxed">
                  {exp.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const EducationSection = () => {
  const [education, setEducation] = useState<any[]>([]);

  useEffect(() => {
    if (isFirebaseConfigured && db) {
      const unsub = onSnapshot(collection(db, 'education'), (snapshot) => {
        setEducation(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })).sort((a: any, b: any) => b.year - a.year));
      });
      return () => unsub();
    }
  }, []);

  if (education.length === 0) return null;

  return (
    <section id="education" className="py-24 px-6 md:px-12 bg-[#fbfbfd] dark:bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold tracking-tight text-[#1d1d1f] dark:text-white mb-12 text-center">
          Ta'lim
        </h2>
        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 dark:before:via-white/10 before:to-transparent">
          {education.map((edu, index) => (
            <div key={edu.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white dark:border-[#1d1d1f] bg-blue-50 dark:bg-blue-500/10 text-blue-500 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10">
                <GraduationCap size={18} />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white dark:bg-[#1d1d1f] shadow-sm border border-gray-100 dark:border-white/5 hover:shadow-md transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                  <h3 className="font-bold text-lg text-[#1d1d1f] dark:text-white">{edu.degree}</h3>
                  <span className="text-xs font-mono px-2 py-1 bg-gray-50 dark:bg-white/5 rounded-md text-[#86868b] dark:text-gray-400 whitespace-nowrap">
                    {edu.year}
                  </span>
                </div>
                <div className="text-blue-600 dark:text-blue-400 font-medium text-sm mb-4">{edu.institution}</div>
                <p className="text-sm text-[#86868b] dark:text-gray-400 leading-relaxed">
                  {edu.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SkillsAndCerts = () => {
  const [skills, setSkills] = useState<any[]>([]);
  const [certs, setCerts] = useState<any[]>([]);

  useEffect(() => {
    if (isFirebaseConfigured && db) {
      const unsubSkills = onSnapshot(collection(db, 'skills'), (snapshot) => {
        setSkills(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      });
      const unsubCerts = onSnapshot(collection(db, 'certificates'), (snapshot) => {
        setCerts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      });
      return () => { unsubSkills(); unsubCerts(); };
    }
  }, []);

  return (
    <section id="skills" className="py-24 px-6 md:px-12 bg-white dark:bg-[#121212]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Skills */}
        <div>
          <h2 className="text-4xl font-bold tracking-tight text-[#1d1d1f] dark:text-white mb-8">Ko'nikmalar</h2>
          {skills.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400">Hali ko'nikmalar qo'shilmagan.</p>
          ) : (
            <div className="space-y-6">
              {skills.map((skill) => (
                <div key={skill.id}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-[#1d1d1f] dark:text-white">{skill.name}</span>
                    <span className="text-sm text-[#86868b] dark:text-gray-400">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-white/5 rounded-full h-3 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="bg-blue-600 h-full rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Certificates */}
        <div>
          <h2 className="text-4xl font-bold tracking-tight text-[#1d1d1f] dark:text-white mb-8">Sertifikatlar</h2>
          {certs.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400">Hali sertifikatlar qo'shilmagan.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {certs.map((cert) => (
                <div key={cert.id} className="bg-[#fbfbfd] dark:bg-[#1d1d1f] rounded-2xl p-6 border border-gray-100 dark:border-white/5 hover:shadow-md transition-all">
                  <Award className="text-blue-500 mb-4" size={32} />
                  <h3 className="text-lg font-bold text-[#1d1d1f] dark:text-white mb-1">{cert.title}</h3>
                  <p className="text-sm text-[#86868b] dark:text-gray-400 mb-4">{cert.issuer} • {cert.year}</p>
                  {cert.link && (
                    <a href={cert.link} target="_blank" rel="noreferrer" className="text-blue-600 text-sm font-medium flex items-center gap-1 hover:underline">
                      Ko'rish <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const StickyProjects = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isFirebaseConfigured && db) {
      const unsubscribe = onSnapshot(collection(db, 'projects'), (snapshot) => {
        const projData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setProjects(projData);
        setLoading(false);
      });
      return () => unsubscribe();
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <section id="projects" className="py-32 px-6 md:px-12 bg-[#fbfbfd] dark:bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-[#1d1d1f] dark:text-white mb-6">Tanlangan Loyihalar</h2>
          <p className="text-xl text-[#86868b] dark:text-gray-400 max-w-2xl mx-auto">Dizayn va kodning mukammal uyg'unligi orqali yaratilgan eng yaxshi ishlarim.</p>
        </div>
        
        {loading ? (
          <div className="text-center text-gray-500 dark:text-gray-400 py-20">Loyihalar yuklanmoqda...</div>
        ) : projects.length === 0 ? (
          <div className="text-center text-gray-500 dark:text-gray-400 py-20 bg-white dark:bg-[#1d1d1f] rounded-[2rem] border border-gray-100 dark:border-white/5">
            Hali loyihalar qo'shilmagan.
          </div>
        ) : (
          <div className="relative">
            {projects.map((project, index) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`sticky top-32 mb-24 rounded-[2.5rem] overflow-hidden ${project.color || 'bg-[#f5f5f7]'} dark:bg-[#1d1d1f] border border-gray-200/50 dark:border-white/10 shadow-xl shadow-black/5`}
                style={{ zIndex: index + 1 }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  <div className="p-12 md:p-20 flex flex-col justify-center">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-white/60 dark:bg-white/10 backdrop-blur-md text-sm font-semibold tracking-wide uppercase text-[#1d1d1f] dark:text-white mb-8 w-max">
                      {project.tag}
                    </span>
                    <h3 className="text-4xl md:text-5xl font-bold text-[#1d1d1f] dark:text-white mb-6 leading-tight">{project.title}</h3>
                    <p className="text-xl text-[#86868b] dark:text-gray-300 mb-10 leading-relaxed">{project.desc}</p>
                    <div className="flex flex-wrap items-center gap-6 mt-10">
                      {project.link && (
                        <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[#1d1d1f] dark:text-white font-semibold text-lg hover:gap-4 transition-all w-max">
                          Batafsil ko'rish <ArrowRight size={20} />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 font-medium text-base hover:text-[#1d1d1f] dark:hover:text-white transition-colors w-max">
                          <Github size={20} /> GitHub Kodi
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="relative h-[400px] lg:h-auto overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="absolute inset-0 w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700 ease-out"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

const Contact = ({ settings }: { settings: any }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFirebaseConfigured || !db) {
      toast.error("Firebase ulanmagan!");
      return;
    }
    setLoading(true);
    try {
      await addDoc(collection(db, 'messages'), {
        ...formData,
        createdAt: new Date().toISOString()
      });
      toast.success("Xabaringiz muvaffaqiyatli yuborildi!");
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      toast.error("Xatolik yuz berdi. Qaytadan urinib ko'ring.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-32 px-6 md:px-12 bg-[#1d1d1f] dark:bg-[#050505] text-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-tight">
            Keling, birga <br/> ajoyib narsa yaratamiz.
          </h2>
          <p className="text-xl text-gray-400 mb-12 font-medium">
            Yangi loyiha ustida ishlashga yoki shunchaki fikr almashishga doim tayyorman.
          </p>
          
          <div className="flex gap-6">
            {settings?.github && (
              <a href={settings.github} target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-[#1d1d1f] transition-all">
                <Github size={24} />
              </a>
            )}
            {settings?.linkedin && (
              <a href={settings.linkedin} target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-[#1d1d1f] transition-all">
                <Linkedin size={24} />
              </a>
            )}
            <a href={`mailto:${settings?.email || 'sanjarbektest111@gmail.com'}`} className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-[#1d1d1f] transition-all">
              <Mail size={24} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white/5 backdrop-blur-xl p-8 md:p-10 rounded-[2rem] border border-white/10"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Ismingiz</label>
              <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-5 text-white focus:outline-none focus:border-blue-500 transition-colors" placeholder="Sanjarbek" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-5 text-white focus:outline-none focus:border-blue-500 transition-colors" placeholder="hello@misol.uz" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Xabar</label>
              <textarea required value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-5 text-white focus:outline-none focus:border-blue-500 transition-colors" rows={4} placeholder="Loyiha haqida qisqacha..."></textarea>
            </div>
            <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-4 rounded-xl font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 text-lg">
              {loading ? 'Yuborilmoqda...' : 'Xabarni yuborish'}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = ({ settings }: { settings: any }) => {
  return (
    <footer className="bg-[#1d1d1f] dark:bg-[#050505] py-12 px-6 md:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-gray-400 text-sm font-medium">
          &copy; {new Date().getFullYear()} Sanjarbek Otabekov. Barcha huquqlar himoyalangan.
        </div>
        <div className="flex gap-6 text-sm font-medium text-gray-400">
          {settings?.resume && <a href={settings.resume} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Rezyume (PDF)</a>}
          {settings?.telegram && <a href={settings.telegram} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Telegram</a>}
          {settings?.instagram && <a href={settings.instagram} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Instagram</a>}
        </div>
      </div>
    </footer>
  );
};

const WorkflowSection = () => {
  const steps = [
    { id: '01', title: 'Tahlil va Rejalashtirish', desc: 'Loyihaning maqsadini tushunish, talablarni o\'rganish va arxitekturani rejalashtirish.' },
    { id: '02', title: 'Dizayn va Prototip', desc: 'Foydalanuvchi interfeysi (UI) va tajribasini (UX) yaratish, interaktiv prototiplar tayyorlash.' },
    { id: '03', title: 'Dasturlash', desc: 'Zamonaviy texnologiyalar yordamida toza, xavfsiz va tezkor kod yozish.' },
    { id: '04', title: 'Testlash va Ishga tushirish', desc: 'Barcha funksiyalarni tekshirish, xatoliklarni to\'g\'rilash va loyihani ommaga taqdim etish.' }
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-[#fbfbfd] dark:bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1d1d1f] dark:text-white mb-4">Ish Jarayoni</h2>
          <p className="text-lg text-[#86868b] dark:text-gray-400 max-w-2xl mx-auto">G'oyadan tortib tayyor mahsulotgacha bo'lgan yo'l</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, i) => (
            <motion.div 
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative z-10 bg-white dark:bg-[#1d1d1f] p-8 rounded-[2rem] border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-md transition-all"
            >
              <div className="text-5xl font-black text-blue-500/20 dark:text-blue-500/10 mb-4">{step.id}</div>
              <h3 className="text-xl font-bold text-[#1d1d1f] dark:text-white mb-3">{step.title}</h3>
              <p className="text-[#86868b] dark:text-gray-400 leading-relaxed text-sm">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TestimonialsSection = () => {
  const testimonials = [
    { id: 1, name: 'Azizbek Rahimov', role: 'CEO, TechStart', text: 'Sanjarbek bilan ishlash juda oson kechdi. U bizning talablarimizni tez tushundi va ajoyib veb-ilova yaratib berdi.', rating: 5 },
    { id: 2, name: 'Malika Karimova', role: 'Marketing Menejer', text: 'Dizayn va funksionallik uyg\'unligi ajoyib. Saytimizning konversiya darajasi sezilarli darajada oshdi.', rating: 5 },
    { id: 3, name: 'Sardor Aliyev', role: 'Startup Asoschisi', text: 'O\'z ishining ustasi. Murakkab muammolarga oddiy va samarali yechimlar topa oladi. Tavsiya qilaman!', rating: 5 }
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-white dark:bg-[#121212]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1d1d1f] dark:text-white mb-4">Mijozlar Fikri</h2>
          <p className="text-lg text-[#86868b] dark:text-gray-400 max-w-2xl mx-auto">Men bilan ishlagan insonlar nima deydi?</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div 
              key={t.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#fbfbfd] dark:bg-[#1d1d1f] p-8 rounded-[2rem] border border-gray-100 dark:border-white/5 hover:shadow-lg transition-all"
            >
              <div className="flex gap-1 text-yellow-400 mb-6">
                {[...Array(t.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <p className="text-[#1d1d1f] dark:text-gray-300 text-lg mb-8 italic">"{t.text}"</p>
              <div>
                <h4 className="font-bold text-[#1d1d1f] dark:text-white">{t.name}</h4>
                <p className="text-sm text-[#86868b] dark:text-gray-400">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function Portfolio() {
  const [isDark, setIsDark] = useState(false);
  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDark = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;

    const unsubSettings = onSnapshot(doc(db, 'settings', 'general'), (docSnap) => {
      if (docSnap.exists()) {
        setSettings(docSnap.data());
      }
    });

    const trackVisit = async () => {
      try {
        const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
        const statRef = doc(db, 'analytics', today);
        
        const visitedKey = `visited_${today}`;
        const isUnique = !localStorage.getItem(visitedKey);

        await setDoc(statRef, {
          views: increment(1),
          visitors: isUnique ? increment(1) : increment(0),
          date: today
        }, { merge: true });

        if (isUnique) {
          localStorage.setItem(visitedKey, 'true');
        }
      } catch (error: any) {
        console.warn("Analytics error (Permissions):", error.message);
      }
    };

    trackVisit();
    return () => unsubSettings();
  }, []);

  return (
    <div className="bg-[#fbfbfd] dark:bg-[#0a0a0a] min-h-screen font-sans selection:bg-blue-500/30 selection:text-[#1d1d1f] dark:selection:text-white transition-colors duration-300">
      <AnimatePresence>
        {loading && <InitialLoader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <ScrollProgress />
          <FloatingNav isDark={isDark} toggleDark={toggleDark} />
          <main>
            <Hero />
            <TechStackMarquee />
            <StatsSection />
            <BentoGrid />
            <ServicesSection />
            <ExperienceSection />
            <EducationSection />
            <SkillsAndCerts />
            <WorkflowSection />
            <TestimonialsSection />
            <StickyProjects />
            <Contact settings={settings} />
          </main>
          <Footer settings={settings} />
          <Chatbot />
        </motion.div>
      )}
    </div>
  );
}
