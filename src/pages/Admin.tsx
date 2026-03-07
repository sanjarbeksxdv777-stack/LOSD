import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, Settings, LogOut, Plus, Trash2, BarChart3, Users, Eye, UploadCloud, Image as ImageIcon, X, MessageSquare, Award, Code, Briefcase, MonitorSmartphone, Server, PenTool, GraduationCap, Globe, Github } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { auth, db, isFirebaseConfigured } from '../lib/firebase';
import { collection, addDoc, deleteDoc, doc, onSnapshot, setDoc, getDoc } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { motion, AnimatePresence } from 'motion/react';
import toast from 'react-hot-toast';

const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message }: any) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white dark:bg-[#1d1d1f] rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-gray-100 dark:border-white/10"
      >
        <h3 className="text-xl font-bold text-[#1d1d1f] dark:text-white mb-2">{title}</h3>
        <p className="text-[#86868b] dark:text-gray-400 mb-6">{message}</p>
        <div className="flex gap-3 justify-end">
          <button onClick={onClose} className="px-5 py-2.5 rounded-xl font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
            Bekor qilish
          </button>
          <button onClick={() => { onConfirm(); onClose(); }} className="px-5 py-2.5 rounded-xl font-medium bg-red-500 text-white hover:bg-red-600 transition-colors shadow-sm shadow-red-500/20">
            O'chirish
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const DeleteButton = ({ onConfirm, title, message, className, children }: any) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <button onClick={() => setIsOpen(true)} className={className}>
        {children || <Trash2 size={18} />}
      </button>
      <ConfirmModal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)} 
        onConfirm={onConfirm} 
        title={title} 
        message={message} 
      />
    </>
  );
};

const Dashboard = () => {
  const [stats, setStats] = useState<any[]>([]);
  const [totals, setTotals] = useState({ views: 0, visitors: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured || !db) {
      setLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(collection(db, 'analytics'), (snapshot) => {
      let totalViews = 0;
      let totalVisitors = 0;
      
      const data = snapshot.docs.map(doc => {
        const d = doc.data();
        totalViews += d.views || 0;
        totalVisitors += d.visitors || 0;
        
        const dateObj = new Date(doc.id);
        const name = dateObj.toLocaleDateString('uz-UZ', { day: 'numeric', month: 'short' });
        
        return { 
          name, 
          views: d.views || 0, 
          visitors: d.visitors || 0, 
          fullDate: doc.id 
        };
      }).sort((a, b) => a.fullDate.localeCompare(b.fullDate));

      const last7Days = data.slice(-7);
      
      setStats(last7Days);
      setTotals({ views: totalViews, visitors: totalVisitors });
      setLoading(false);
    }, (error) => {
      console.warn("Analytics fetch error:", error.message);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-[#1d1d1f]">Google Analytics (Ko'rinish)</h2>
          <p className="text-[#86868b] mt-1">Saytingizning so'nggi 7 kundagi statistikasi (Real vaqt)</p>
        </div>
        <Link 
          to="/" 
          className="flex items-center gap-2 px-6 py-3 bg-[#1d1d1f] text-white rounded-full font-medium hover:bg-gray-800 transition-all shadow-md hover:shadow-lg"
        >
          <Globe size={18} />
          Saytga qaytish
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
              <Eye size={24} />
            </div>
            <div>
              <p className="text-sm text-[#86868b] font-medium">Umumiy ko'rishlar</p>
              <h3 className="text-2xl font-bold text-[#1d1d1f]">{totals.views}</h3>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600">
              <Users size={24} />
            </div>
            <div>
              <p className="text-sm text-[#86868b] font-medium">Noyob tashrifchilar</p>
              <h3 className="text-2xl font-bold text-[#1d1d1f]">{totals.visitors}</h3>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600">
              <BarChart3 size={24} />
            </div>
            <div>
              <p className="text-sm text-[#86868b] font-medium">O'rtacha vaqt</p>
              <h3 className="text-2xl font-bold text-[#1d1d1f]">--</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
        <h3 className="text-xl font-bold text-[#1d1d1f] mb-8">Tashriflar grafigi</h3>
        <div className="w-full h-[400px]">
          {loading ? (
            <div className="w-full h-full flex items-center justify-center text-gray-400">Yuklanmoqda...</div>
          ) : stats.length === 0 ? (
            <div className="w-full h-full flex items-center justify-center text-gray-400">Hali ma'lumot yo'q</div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#86868b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#86868b' }} dx={-10} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                  cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '5 5' }}
                />
                <Area type="monotone" dataKey="views" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
                <Area type="monotone" dataKey="visitors" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorVisitors)" />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
};

const ProjectsManager = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    title: '', desc: '', image: '', tag: '', link: '', githubUrl: '', color: 'bg-[#f5f5f7]'
  });

  useEffect(() => {
    if (!isFirebaseConfigured || !db) {
      setLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(collection(db, 'projects'), (snapshot) => {
      const projData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProjects(projData);
      setLoading(false);
    }, (error) => {
      console.warn("Projects fetch error:", error.message);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const uploadImageToImgBB = async (file: File) => {
    const apiKey = import.meta.env.VITE_IMGBB_API_KEY;
    if (!apiKey) {
      throw new Error("ImgBB API kaliti topilmadi! .env faylni tekshiring.");
    }

    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();
    if (data.success) {
      return data.data.url;
    } else {
      throw new Error(data.error.message || "Rasm yuklashda xatolik yuz berdi");
    }
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      const toastId = toast.loading("Rasm yuklanmoqda...");
      const imageUrl = await uploadImageToImgBB(file);
      setFormData({ ...formData, image: imageUrl });
      toast.success("Rasm muvaffaqiyatli yuklandi!", { id: toastId });
    } catch (error: any) {
      toast.error(error.message || "Xatolik yuz berdi");
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.image) {
      toast.error("Iltimos, rasm yuklang!");
      return;
    }

    if (!isFirebaseConfigured || !db) {
      toast.error("Firebase ulanmagan!");
      return;
    }

    try {
      const toastId = toast.loading("Loyiha saqlanmoqda...");
      await addDoc(collection(db, 'projects'), formData);
      toast.success("Loyiha muvaffaqiyatli qo'shildi!", { id: toastId });
      setIsAdding(false);
      setFormData({ title: '', desc: '', image: '', tag: '', link: '', githubUrl: '', color: 'bg-[#f5f5f7]' });
    } catch (error) {
      console.error("Error adding document: ", error);
      toast.error("Loyiha qo'shishda xatolik yuz berdi");
    }
  };

  const handleDelete = async (id: string) => {
    if (!isFirebaseConfigured || !db) return;
    
    try {
      await deleteDoc(doc(db, 'projects', id));
      toast.success("Loyiha o'chirildi");
    } catch (error) {
      console.error("Error deleting document: ", error);
      toast.error("O'chirishda xatolik yuz berdi");
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-[#1d1d1f]">Loyihalar</h2>
          <p className="text-[#86868b] mt-1">Portfoliodagi loyihalarni boshqarish</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-[#1d1d1f] text-white px-6 py-3 rounded-full font-medium flex items-center gap-2 hover:bg-black transition-colors"
        >
          {isAdding ? 'Bekor qilish' : <><Plus size={20} /> Yangi qo'shish</>}
        </button>
      </div>

      {isAdding && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm"
        >
          <h3 className="text-xl font-bold mb-6">Yangi loyiha qo'shish</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Sarlavha</label>
              <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Loyiha nomi" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Kategoriya (Tag)</label>
              <input required type="text" value={formData.tag} onChange={e => setFormData({...formData, tag: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Masalan: Web Ilova" />
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Havola (Link)</label>
              <input type="url" value={formData.link} onChange={e => setFormData({...formData, link: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="https://..." />
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-[#1d1d1f] mb-2">GitHub Kodi (Link)</label>
              <input type="url" value={formData.githubUrl} onChange={e => setFormData({...formData, githubUrl: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="https://github.com/..." />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Qisqacha ta'rif</label>
              <textarea required value={formData.desc} onChange={e => setFormData({...formData, desc: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" rows={3} placeholder="Loyiha haqida qisqacha ma'lumot..."></textarea>
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Loyiha rasmi</label>
              <div 
                onClick={() => !isUploading && fileInputRef.current?.click()}
                className={`w-full border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${formData.image ? 'border-blue-500 bg-blue-50/50' : 'border-gray-300 hover:border-blue-500 hover:bg-gray-50'} ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageChange} 
                  accept="image/*" 
                  className="hidden" 
                />
                
                {formData.image ? (
                  <div className="relative w-full max-w-md mx-auto h-48 rounded-xl overflow-hidden">
                    <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                    <button 
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setFormData({...formData, image: ''}); }}
                      className="absolute top-2 right-2 w-8 h-8 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-red-500 transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-4">
                    <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-4">
                      {isUploading ? <UploadCloud className="animate-bounce" size={32} /> : <ImageIcon size={32} />}
                    </div>
                    <p className="text-[#1d1d1f] font-medium mb-1">
                      {isUploading ? 'Rasm yuklanmoqda...' : 'Rasmni yuklash uchun bosing'}
                    </p>
                    <p className="text-sm text-[#86868b]">PNG, JPG yoki WEBP (Max: 5MB)</p>
                  </div>
                )}
              </div>
            </div>

            <div className="md:col-span-2">
              <button 
                type="submit" 
                disabled={isUploading || !formData.image}
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed w-full md:w-auto"
              >
                Saqlash va Nashr etish
              </button>
            </div>
          </form>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full text-center py-12 text-gray-500">Yuklanmoqda...</div>
        ) : projects.length === 0 ? (
          <div className="col-span-full text-center py-12 bg-white rounded-[2rem] border border-gray-100">
            <FolderKanban className="mx-auto text-gray-300 mb-4" size={48} />
            <p className="text-gray-500 font-medium">Hali loyihalar qo'shilmagan.</p>
          </div>
        ) : projects.map((project) => (
          <div key={project.id} className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm group">
            <div className="h-48 overflow-hidden relative">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-4 right-4 flex gap-2">
                <DeleteButton 
                  onConfirm={() => handleDelete(project.id)} 
                  title="Loyihani o'chirish" 
                  message="Haqiqatan ham bu loyihani o'chirmoqchimisiz? Bu amalni ortga qaytarib bo'lmaydi."
                  className="w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-colors shadow-sm"
                >
                  <Trash2 size={18} />
                </DeleteButton>
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 block">{project.tag}</span>
                {project.githubUrl && <Github size={16} className="text-gray-400" />}
              </div>
              <h3 className="text-xl font-bold text-[#1d1d1f] mb-2">{project.title}</h3>
              <p className="text-[#86868b] text-sm line-clamp-2">{project.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ExperienceManager = () => {
  const [experiences, setExperiences] = useState<any[]>([]);
  const [formData, setFormData] = useState({ role: '', company: '', year: '', desc: '' });

  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;
    const unsubscribe = onSnapshot(collection(db, 'experiences'), (snapshot) => {
      setExperiences(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })).sort((a: any, b: any) => b.year - a.year));
    }, (error) => console.warn("Experiences fetch error:", error.message));
    return () => unsubscribe();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'experiences'), formData);
      setFormData({ role: '', company: '', year: '', desc: '' });
      toast.success("Tajriba qo'shildi");
    } catch (e) {
      toast.error("Xatolik");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'experiences', id));
      toast.success("O'chirildi");
    } catch (e) {
      toast.error("Xatolik");
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-[#1d1d1f]">Tajriba</h2>
        <p className="text-[#86868b] mt-1">Ish tajribasi va faoliyat</p>
      </div>

      <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div>
            <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Lavozim</label>
            <input required type="text" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Frontend Developer" />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Kompaniya</label>
            <input required type="text" value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Google Inc." />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Yil</label>
            <input required type="text" value={formData.year} onChange={e => setFormData({...formData, year: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="2022 - 2024" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Ta'rif</label>
            <textarea required value={formData.desc} onChange={e => setFormData({...formData, desc: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" rows={3} placeholder="Nimalar qildingiz..."></textarea>
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors w-full md:w-auto">
              Tajriba qo'shish
            </button>
          </div>
        </form>

        <div className="space-y-4">
          {experiences.map(exp => (
            <div key={exp.id} className="flex justify-between items-start bg-gray-50 p-4 rounded-xl border border-gray-100">
              <div>
                <p className="font-bold text-[#1d1d1f]">{exp.role} <span className="text-blue-600 ml-2">{exp.year}</span></p>
                <p className="text-sm text-gray-600 font-medium mb-1">{exp.company}</p>
                <p className="text-sm text-gray-500">{exp.desc}</p>
              </div>
              <DeleteButton 
                onConfirm={() => handleDelete(exp.id)} 
                title="Tajribani o'chirish" 
                message="Haqiqatan ham bu tajribani o'chirmoqchimisiz?"
                className="text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const EducationManager = () => {
  const [education, setEducation] = useState<any[]>([]);
  const [formData, setFormData] = useState({ degree: '', institution: '', year: '', desc: '' });

  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;
    const unsubscribe = onSnapshot(collection(db, 'education'), (snapshot) => {
      setEducation(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })).sort((a: any, b: any) => b.year - a.year));
    }, (error) => console.warn("Education fetch error:", error.message));
    return () => unsubscribe();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'education'), formData);
      setFormData({ degree: '', institution: '', year: '', desc: '' });
      toast.success("Ta'lim qo'shildi");
    } catch (e) {
      toast.error("Xatolik");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'education', id));
      toast.success("O'chirildi");
    } catch (e) {
      toast.error("Xatolik");
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-[#1d1d1f]">Ta'lim</h2>
        <p className="text-[#86868b] mt-1">O'qish joylari va darajalar</p>
      </div>

      <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div>
            <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Daraja / Yo'nalish</label>
            <input required type="text" value={formData.degree} onChange={e => setFormData({...formData, degree: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Bakalavr..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Muassasa</label>
            <input required type="text" value={formData.institution} onChange={e => setFormData({...formData, institution: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="TATU..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Yil</label>
            <input required type="text" value={formData.year} onChange={e => setFormData({...formData, year: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="2018 - 2022" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Ta'rif</label>
            <textarea required value={formData.desc} onChange={e => setFormData({...formData, desc: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" rows={3} placeholder="Qo'shimcha ma'lumot..."></textarea>
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors w-full md:w-auto">
              Ta'lim qo'shish
            </button>
          </div>
        </form>

        <div className="space-y-4">
          {education.map(edu => (
            <div key={edu.id} className="flex justify-between items-start bg-gray-50 p-4 rounded-xl border border-gray-100">
              <div>
                <p className="font-bold text-[#1d1d1f]">{edu.degree} <span className="text-blue-600 ml-2">{edu.year}</span></p>
                <p className="text-sm text-gray-600 font-medium mb-1">{edu.institution}</p>
                <p className="text-sm text-gray-500">{edu.desc}</p>
              </div>
              <DeleteButton 
                onConfirm={() => handleDelete(edu.id)} 
                title="Ta'limni o'chirish" 
                message="Haqiqatan ham bu ta'limni o'chirmoqchimisiz?"
                className="text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const SkillsManager = () => {
  const [skills, setSkills] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [level, setLevel] = useState('50');

  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;
    const unsubscribe = onSnapshot(collection(db, 'skills'), (snapshot) => {
      setSkills(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (error) => console.warn("Skills fetch error:", error.message));
    return () => unsubscribe();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !level) return;
    try {
      await addDoc(collection(db, 'skills'), { name, level: parseInt(level) });
      setName(''); setLevel('50');
      toast.success("Ko'nikma qo'shildi");
    } catch (e) {
      toast.error("Xatolik");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'skills', id));
      toast.success("O'chirildi");
    } catch (e) {
      toast.error("Xatolik");
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-[#1d1d1f]">Ko'nikmalar</h2>
        <p className="text-[#86868b] mt-1">Dasturlash tillari va texnologiyalar</p>
      </div>

      <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
        <form onSubmit={handleAdd} className="flex flex-col md:flex-row gap-4 items-end mb-8">
          <div className="flex-1 w-full">
            <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Nomi</label>
            <input required type="text" value={name} onChange={e => setName(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="React, Node.js..." />
          </div>
          <div className="w-full md:w-32">
            <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Daraja (%)</label>
            <input required type="number" min="0" max="100" value={level} onChange={e => setLevel(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors w-full md:w-auto h-[50px]">
            Qo'shish
          </button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map(s => (
            <div key={s.id} className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-100">
              <div>
                <p className="font-bold text-[#1d1d1f]">{s.name}</p>
                <p className="text-sm text-gray-500">{s.level}%</p>
              </div>
              <DeleteButton 
                onConfirm={() => handleDelete(s.id)} 
                title="Ko'nikmani o'chirish" 
                message="Haqiqatan ham bu ko'nikmani o'chirmoqchimisiz?"
                className="text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const CertificatesManager = () => {
  const [certs, setCerts] = useState<any[]>([]);
  const [formData, setFormData] = useState({ title: '', issuer: '', year: '', link: '' });

  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;
    const unsubscribe = onSnapshot(collection(db, 'certificates'), (snapshot) => {
      setCerts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (error) => console.warn("Certs fetch error:", error.message));
    return () => unsubscribe();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'certificates'), formData);
      setFormData({ title: '', issuer: '', year: '', link: '' });
      toast.success("Sertifikat qo'shildi");
    } catch (e) {
      toast.error("Xatolik");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'certificates', id));
      toast.success("O'chirildi");
    } catch (e) {
      toast.error("Xatolik");
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-[#1d1d1f]">Sertifikatlar</h2>
        <p className="text-[#86868b] mt-1">Yutuqlar va sertifikatlar</p>
      </div>

      <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div>
            <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Nomi</label>
            <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="AWS Certified..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Tashkilot</label>
            <input required type="text" value={formData.issuer} onChange={e => setFormData({...formData, issuer: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Amazon..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Yil</label>
            <input required type="text" value={formData.year} onChange={e => setFormData({...formData, year: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="2024" />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Havola (ixtiyoriy)</label>
            <input type="url" value={formData.link} onChange={e => setFormData({...formData, link: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="https://..." />
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors w-full md:w-auto">
              Sertifikat qo'shish
            </button>
          </div>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certs.map(c => (
            <div key={c.id} className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-100">
              <div>
                <p className="font-bold text-[#1d1d1f]">{c.title}</p>
                <p className="text-sm text-gray-500">{c.issuer} • {c.year}</p>
              </div>
              <DeleteButton 
                onConfirm={() => handleDelete(c.id)} 
                title="Sertifikatni o'chirish" 
                message="Haqiqatan ham bu sertifikatni o'chirmoqchimisiz?"
                className="text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ServicesManager = () => {
  const [services, setServices] = useState<any[]>([]);
  const [formData, setFormData] = useState({ title: '', desc: '', icon: 'Code' });

  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;
    const unsubscribe = onSnapshot(collection(db, 'services'), (snapshot) => {
      setServices(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (error) => console.warn("Services fetch error:", error.message));
    return () => unsubscribe();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'services'), formData);
      setFormData({ title: '', desc: '', icon: 'Code' });
      toast.success("Xizmat qo'shildi");
    } catch (e) {
      toast.error("Xatolik");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'services', id));
      toast.success("O'chirildi");
    } catch (e) {
      toast.error("Xatolik");
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-[#1d1d1f]">Xizmatlar</h2>
        <p className="text-[#86868b] mt-1">Taklif etiladigan xizmatlar</p>
      </div>

      <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div>
            <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Nomi</label>
            <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Web Dasturlash" />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Ikonka</label>
            <select value={formData.icon} onChange={e => setFormData({...formData, icon: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="Code">Code</option>
              <option value="MonitorSmartphone">Monitor & Smartphone</option>
              <option value="Server">Server</option>
              <option value="PenTool">Pen Tool (Design)</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Ta'rif</label>
            <textarea required value={formData.desc} onChange={e => setFormData({...formData, desc: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" rows={3} placeholder="Xizmat haqida ma'lumot..."></textarea>
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors w-full md:w-auto">
              Xizmat qo'shish
            </button>
          </div>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {services.map(s => (
            <div key={s.id} className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-100">
              <div>
                <p className="font-bold text-[#1d1d1f]">{s.title}</p>
                <p className="text-sm text-gray-500">{s.desc}</p>
              </div>
              <DeleteButton 
                onConfirm={() => handleDelete(s.id)} 
                title="Xizmatni o'chirish" 
                message="Haqiqatan ham bu xizmatni o'chirmoqchimisiz?"
                className="text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const SettingsManager = () => {
  const [heroImage, setHeroImage] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [socials, setSocials] = useState({ github: '', linkedin: '', telegram: '', instagram: '', resume: '', email: '' });
  const [isSavingSocials, setIsSavingSocials] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;
    const fetchSettings = async () => {
      try {
        const docSnap = await getDoc(doc(db, 'settings', 'hero'));
        if (docSnap.exists() && docSnap.data().image) {
          setHeroImage(docSnap.data().image);
        }
        
        const generalSnap = await getDoc(doc(db, 'settings', 'general'));
        if (generalSnap.exists()) {
          setSocials({ ...socials, ...generalSnap.data() });
        }
      } catch (error: any) {
        console.warn("Settings fetch error:", error.message);
      }
    };
    fetchSettings();
  }, []);

  const uploadImageToImgBB = async (file: File) => {
    const apiKey = import.meta.env.VITE_IMGBB_API_KEY;
    if (!apiKey) {
      throw new Error("ImgBB API kaliti topilmadi! .env faylni tekshiring.");
    }

    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();
    if (data.success) {
      return data.data.url;
    } else {
      throw new Error(data.error.message || "Rasm yuklashda xatolik yuz berdi");
    }
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      const toastId = toast.loading("Rasm yuklanmoqda...");
      const imageUrl = await uploadImageToImgBB(file);
      
      if (isFirebaseConfigured && db) {
        await setDoc(doc(db, 'settings', 'hero'), { image: imageUrl }, { merge: true });
      }
      
      setHeroImage(imageUrl);
      toast.success("Hero rasmi muvaffaqiyatli saqlandi!", { id: toastId });
    } catch (error: any) {
      toast.error(error.message || "Xatolik yuz berdi");
    } finally {
      setIsUploading(false);
    }
  };

  const removeImage = async () => {
    if (!isFirebaseConfigured || !db) return;
    try {
      await setDoc(doc(db, 'settings', 'hero'), { image: '' }, { merge: true });
      setHeroImage('');
      toast.success("Rasm o'chirildi");
    } catch (error) {
      toast.error("Xatolik yuz berdi");
    }
  };

  const handleSaveSocials = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFirebaseConfigured || !db) return;
    setIsSavingSocials(true);
    try {
      await setDoc(doc(db, 'settings', 'general'), socials, { merge: true });
      toast.success("Ma'lumotlar saqlandi");
    } catch (error) {
      toast.error("Xatolik yuz berdi");
    } finally {
      setIsSavingSocials(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-[#1d1d1f]">Sozlamalar</h2>
        <p className="text-[#86868b] mt-1">Sayt sozlamalari va ko'rinishi</p>
      </div>

      <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
            <ImageIcon size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#1d1d1f]">Hero Rasmi</h3>
            <p className="text-sm text-[#86868b]">Bosh sahifadagi asosiy rasm (ixtiyoriy)</p>
          </div>
        </div>

        <div 
          onClick={() => !isUploading && fileInputRef.current?.click()}
          className={`w-full max-w-xl border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all mb-12 ${heroImage ? 'border-blue-500 bg-blue-50/50' : 'border-gray-300 hover:border-blue-500 hover:bg-gray-50'} ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageChange} 
            accept="image/*" 
            className="hidden" 
          />
          
          {heroImage ? (
            <div className="relative w-full h-64 rounded-xl overflow-hidden">
              <img src={heroImage} alt="Hero Preview" className="w-full h-full object-cover" />
              <button 
                type="button"
                onClick={(e) => { e.stopPropagation(); removeImage(); }}
                className="absolute top-2 right-2 w-8 h-8 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-red-500 transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8">
              <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-4">
                {isUploading ? <UploadCloud className="animate-bounce" size={32} /> : <ImageIcon size={32} />}
              </div>
              <p className="text-[#1d1d1f] font-medium mb-1">
                {isUploading ? 'Rasm yuklanmoqda...' : 'Rasmni yuklash uchun bosing'}
              </p>
              <p className="text-sm text-[#86868b]">PNG, JPG yoki WEBP (Max: 5MB)</p>
            </div>
          )}
        </div>

        <div className="border-t border-gray-100 pt-8">
          <h3 className="text-xl font-bold text-[#1d1d1f] mb-6">Ijtimoiy tarmoqlar va Havolalar</h3>
          <form onSubmit={handleSaveSocials} className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            <div>
              <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Email</label>
              <input type="email" value={socials.email} onChange={e => setSocials({...socials, email: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="hello@misol.uz" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Rezyume (PDF Link)</label>
              <input type="url" value={socials.resume} onChange={e => setSocials({...socials, resume: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="https://..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#1d1d1f] mb-2">GitHub</label>
              <input type="url" value={socials.github} onChange={e => setSocials({...socials, github: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="https://github.com/..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#1d1d1f] mb-2">LinkedIn</label>
              <input type="url" value={socials.linkedin} onChange={e => setSocials({...socials, linkedin: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="https://linkedin.com/in/..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Telegram</label>
              <input type="url" value={socials.telegram} onChange={e => setSocials({...socials, telegram: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="https://t.me/..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#1d1d1f] mb-2">Instagram</label>
              <input type="url" value={socials.instagram} onChange={e => setSocials({...socials, instagram: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="https://instagram.com/..." />
            </div>
            <div className="md:col-span-2">
              <button type="submit" disabled={isSavingSocials} className="bg-[#1d1d1f] text-white px-8 py-3 rounded-xl font-medium hover:bg-black transition-colors disabled:opacity-50">
                {isSavingSocials ? 'Saqlanmoqda...' : 'Saqlash'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const MessagesManager = () => {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured || !db) {
      setLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(collection(db, 'messages'), (snapshot) => {
      const msgData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })).sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setMessages(msgData);
      setLoading(false);
    }, (error) => {
      console.warn("Messages fetch error:", error.message);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id: string) => {
    if (!isFirebaseConfigured || !db) return;
    try {
      await deleteDoc(doc(db, 'messages', id));
      toast.success("Xabar o'chirildi");
    } catch (error) {
      toast.error("O'chirishda xatolik yuz berdi");
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-[#1d1d1f]">Xabarlar</h2>
        <p className="text-[#86868b] mt-1">Portfoliodan kelgan xabarlar</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {loading ? (
          <div className="text-center py-12 text-gray-500">Yuklanmoqda...</div>
        ) : messages.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-[2rem] border border-gray-100">
            <MessageSquare className="mx-auto text-gray-300 mb-4" size={48} />
            <p className="text-gray-500 font-medium">Hali xabarlar yo'q.</p>
          </div>
        ) : messages.map((msg) => (
          <div key={msg.id} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col md:flex-row gap-6 justify-between items-start">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-lg font-bold text-[#1d1d1f]">{msg.name}</h3>
                <span className="text-sm text-gray-400 bg-gray-50 px-3 py-1 rounded-full">{new Date(msg.createdAt).toLocaleString('uz-UZ')}</span>
              </div>
              <a href={`mailto:${msg.email}`} className="text-blue-600 text-sm font-medium mb-4 inline-block hover:underline">{msg.email}</a>
              <p className="text-[#1d1d1f] bg-gray-50 p-4 rounded-2xl">{msg.message}</p>
            </div>
            <DeleteButton 
              onConfirm={() => handleDelete(msg.id)} 
              title="Xabarni o'chirish" 
              message="Haqiqatan ham bu xabarni o'chirmoqchimisiz?"
              className="w-10 h-10 shrink-0 bg-red-50 text-red-500 rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors"
            >
              <Trash2 size={18} />
            </DeleteButton>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function Admin() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isFirebaseConfigured) {
      navigate('/login');
      return;
    }
    
    const unsubscribe = auth?.onAuthStateChanged((user) => {
      if (!user) {
        navigate('/login');
      }
    });
    return () => unsubscribe && unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    if (isFirebaseConfigured && auth) {
      await signOut(auth);
    }
    toast.success("Tizimdan chiqdingiz");
    navigate('/login');
  };

  const navItems = [
    { path: '/admin', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { path: '/admin/projects', icon: <FolderKanban size={20} />, label: 'Loyihalar' },
    { path: '/admin/services', icon: <MonitorSmartphone size={20} />, label: 'Xizmatlar' },
    { path: '/admin/experience', icon: <Briefcase size={20} />, label: 'Tajriba' },
    { path: '/admin/education', icon: <GraduationCap size={20} />, label: "Ta'lim" },
    { path: '/admin/skills', icon: <Code size={20} />, label: "Ko'nikmalar" },
    { path: '/admin/certs', icon: <Award size={20} />, label: 'Sertifikatlar' },
    { path: '/admin/messages', icon: <MessageSquare size={20} />, label: 'Xabarlar' },
    { path: '/admin/settings', icon: <Settings size={20} />, label: 'Sozlamalar' },
  ];

  return (
    <div className="min-h-screen bg-[#fbfbfd] flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-white border-b md:border-b-0 md:border-r border-gray-100 flex flex-col md:fixed md:h-full z-20">
        <div className="p-6 md:p-8 flex justify-between items-center md:block">
          <div>
            <Link to="/" className="text-2xl font-bold tracking-tight text-[#1d1d1f]">Sanjarbek<span className="text-blue-600">.</span></Link>
            <p className="text-xs text-[#86868b] mt-1 uppercase tracking-widest font-semibold">Admin Panel</p>
          </div>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-2 md:mt-4 flex md:flex-col overflow-x-auto md:overflow-visible pb-4 md:pb-0 scrollbar-hide">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.path} 
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl font-medium transition-all whitespace-nowrap ${isActive ? 'bg-[#1d1d1f] text-white shadow-md' : 'text-[#86868b] hover:bg-gray-50 hover:text-[#1d1d1f]'}`}
              >
                {item.icon}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 flex flex-col gap-2 border-t border-gray-100">
          <Link 
            to="/"
            className="flex items-center justify-center md:justify-start gap-3 px-4 py-3.5 w-full rounded-2xl font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 transition-all"
          >
            <Globe size={20} />
            <span className="hidden md:inline">Saytga qaytish</span>
          </Link>
          <button 
            onClick={handleLogout}
            className="flex items-center justify-center md:justify-start gap-3 px-4 py-3.5 w-full rounded-2xl font-medium text-red-500 hover:bg-red-50 transition-all"
          >
            <LogOut size={20} />
            <span className="hidden md:inline">Tizimdan chiqish</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-72 p-6 md:p-10">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<ProjectsManager />} />
          <Route path="/services" element={<ServicesManager />} />
          <Route path="/experience" element={<ExperienceManager />} />
          <Route path="/education" element={<EducationManager />} />
          <Route path="/skills" element={<SkillsManager />} />
          <Route path="/certs" element={<CertificatesManager />} />
          <Route path="/messages" element={<MessagesManager />} />
          <Route path="/settings" element={<SettingsManager />} />
        </Routes>
      </main>
    </div>
  );
}
