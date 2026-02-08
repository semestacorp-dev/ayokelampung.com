
import React, { useState } from 'react';
import { 
  Lock, 
  Mail, 
  ArrowRight, 
  Github, 
  Chrome, 
  Loader2, 
  ShieldCheck, 
  AlertCircle, 
  ChevronLeft,
  Fingerprint,
  Key,
  User
} from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess: (role: string) => void;
  onBack: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onBack }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState<'login' | 'mfa'>('login');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Updated validation to use ayoadmin1 / 1234
    setTimeout(() => {
      if (username === 'ayoadmin1' && password === '1234') {
        setStep('mfa');
      } else {
        setError('Invalid administrative credentials. Access denied.');
      }
      setIsLoading(false);
    }, 1200);
  };

  const handleVerifyMfa = () => {
    setIsLoading(true);
    setTimeout(() => {
      onLoginSuccess('SUPER_ADMIN');
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-blue-950 flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-500/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-400/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <button 
          onClick={onBack}
          className="flex items-center text-white/50 hover:text-white mb-8 transition-colors group"
        >
          <ChevronLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-black uppercase tracking-widest">Back to Portal</span>
        </button>

        <div className="bg-white/5 backdrop-blur-2xl rounded-[3rem] p-10 border border-white/10 shadow-3xl">
          <div className="text-center mb-10">
            <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl border border-white/20 rotate-3 overflow-hidden">
              <img 
                src="https://lh3.googleusercontent.com/d/14IF5dZOzmClLqsxPQlmUT0rh-AR5v9jY" 
                alt="Ayo Admin" 
                className="w-full h-full object-cover p-2"
              />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight mb-2 uppercase">
              AYO<span className="text-orange-500">ADMIN</span>
            </h1>
            <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em]">Secure Gateway Access</p>
          </div>

          {step === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-6">
              {error && (
                <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-2xl flex items-start space-x-3 animate-in fade-in slide-in-from-top-2">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                  <p className="text-red-200 text-xs font-bold leading-relaxed">{error}</p>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-[10px] font-black text-white/30 uppercase tracking-widest ml-2">Username / Admin ID</label>
                <div className="relative">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                  <input 
                    type="text" 
                    required
                    placeholder="ayoadmin1"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-5 text-white placeholder:text-white/10 outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500/50 transition-all font-medium"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-white/30 uppercase tracking-widest ml-2">Security Pin / Password</label>
                <div className="relative">
                  <Key className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                  <input 
                    type="password" 
                    required
                    placeholder="••••"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-5 text-white placeholder:text-white/10 outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500/50 transition-all font-medium"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={isLoading}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-orange-500/20 active:scale-[0.98] transition-all flex items-center justify-center"
              >
                {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <>Sign In <ArrowRight className="w-5 h-5 ml-2" /></>}
              </button>

              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
                <div className="relative flex justify-center text-[10px] uppercase font-black tracking-widest text-white/20"><span className="bg-blue-950 px-4">Or Continue With</span></div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button type="button" className="flex items-center justify-center py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <Chrome className="w-5 h-5 text-white" />
                </button>
                <button type="button" className="flex items-center justify-center py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <Github className="w-5 h-5 text-white" />
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-8 text-center animate-in zoom-in-95 duration-500">
               <div className="w-24 h-24 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto relative">
                 <div className="absolute inset-0 border-2 border-blue-500/20 rounded-full animate-ping"></div>
                 <Fingerprint className="w-12 h-12 text-blue-400" />
               </div>
               <div>
                 <h2 className="text-xl font-black text-white mb-2 tracking-tight">MFA Verification</h2>
                 <p className="text-white/40 text-xs font-medium leading-relaxed px-4">
                   Proxy security requires biometric or token validation to proceed to the Super Admin cluster.
                 </p>
               </div>
               <button 
                onClick={handleVerifyMfa}
                disabled={isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-blue-600/20 active:scale-[0.98] transition-all flex items-center justify-center"
              >
                {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <>Verify Identity <ShieldCheck className="w-5 h-5 ml-2" /></>}
              </button>
              <button 
                onClick={() => setStep('login')}
                className="text-white/20 hover:text-white/50 text-[10px] font-black uppercase tracking-widest transition-colors"
              >
                Use alternative method
              </button>
            </div>
          )}
        </div>
        
        <p className="mt-10 text-center text-[9px] font-black text-white/20 uppercase tracking-[0.4em] px-8 leading-relaxed">
          Authorized personal only. All activity is logged and monitored under regional digital sovereignty protocols.
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
