import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, ArrowRight, ShieldCheck, ArrowLeft } from 'lucide-react';
import { auth, isFirebaseConfigured } from '../lib/firebase';
import { signInWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth';
import toast from 'react-hot-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) return;
    
    // Redirect if already logged in
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate('/admin');
      }
    });
    
    return () => unsubscribe();
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isFirebaseConfigured || !auth) {
      toast.error("Firebase ulanmagan! Iltimos, .env faylni tekshiring.");
      return;
    }

    setLoading(true);
    const toastId = toast.loading("Tizimga kirilmoqda...");

    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success("Muvaffaqiyatli kirdingiz!", { id: toastId });
      navigate('/admin');
    } catch (error: any) {
      console.error("Login error:", error);
      toast.error("Email yoki parol noto'g'ri!", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fbfbfd] flex items-center justify-center p-6 relative overflow-hidden">
      <Link 
        to="/" 
        className="absolute top-8 left-8 flex items-center gap-2 text-[#86868b] hover:text-[#1d1d1f] font-medium transition-colors z-20"
      >
        <ArrowLeft size={20} />
        Saytga qaytish
      </Link>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="w-full max-w-md bg-white rounded-[2rem] p-10 shadow-xl shadow-black/5 border border-gray-100 relative z-10">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-[#1d1d1f] rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-lg shadow-black/10">
            <ShieldCheck size={32} />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[#1d1d1f] mb-2">Admin Panel</h1>
          <p className="text-[#86868b] font-medium">Xavfsiz boshqaruv paneliga xush kelibsiz</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-[#1d1d1f] mb-2">Email manzil</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-4 pl-12 pr-4 text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all font-medium" 
                placeholder="admin@misol.uz"
                required
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-[#1d1d1f] mb-2">Parol</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-4 pl-12 pr-4 text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all font-medium" 
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#1d1d1f] text-white py-4 rounded-xl font-medium hover:bg-black transition-colors flex items-center justify-center gap-2 group disabled:opacity-50"
          >
            {loading ? 'Tekshirilmoqda...' : 'Tizimga kirish'}
            {!loading && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
          </button>
        </form>
      </div>
    </div>
  );
}
