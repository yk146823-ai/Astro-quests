import React, { useState } from 'react';
import { LoginState, LoginService } from '../types';

interface LoginGateProps {
  onComplete: () => void;
}

const LoginGate: React.FC<LoginGateProps> = ({ onComplete }) => {
  const [logins, setLogins] = useState<LoginState>({
    google: false,
    microsoft: false,
    roblox: false,
  });
  const [activeModal, setActiveModal] = useState<LoginService | null>(null);
  const [modalLoading, setModalLoading] = useState(false);

  const handleOpenLogin = (service: LoginService) => {
    if (logins[service]) return;
    setActiveModal(service);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModal) return;
    
    setModalLoading(true);
    
    // Simulate network authentication delay
    setTimeout(() => {
      setLogins(prev => ({ ...prev, [activeModal]: true }));
      setModalLoading(false);
      setActiveModal(null);
    }, 1500);
  };

  const allLoggedIn = logins.google && logins.microsoft && logins.roblox;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-black p-4 relative overflow-hidden">
      {/* Background decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
         <div className="absolute top-10 left-10 w-64 h-64 bg-blue-500 rounded-full blur-3xl animate-pulse-slow"></div>
         <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-600 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="z-10 text-center mb-12">
        <div className="inline-block mb-4">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.3)] animate-float mx-auto">
            {/* Abstract Astro Face */}
            <div className="relative w-16 h-12 bg-blue-600 rounded-xl flex justify-center items-center space-x-2 overflow-hidden border-2 border-gray-800">
               <div className="w-3 h-6 bg-cyan-300 rounded-full animate-blink shadow-[0_0_5px_cyan]"></div>
               <div className="w-3 h-6 bg-cyan-300 rounded-full animate-blink shadow-[0_0_5px_cyan]"></div>
            </div>
          </div>
        </div>
        <h1 className="text-4xl md:text-6xl font-tech font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white mb-4">
          ASTRO'S ACCESS
        </h1>
        <p className="text-blue-200 text-lg max-w-md mx-auto">
          Multiverse synchronization required. Please authenticate all reality modules to pilot the Dual Speeder.
        </p>
      </div>

      <div className="z-10 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        
        {/* Google Module */}
        <LoginCard 
          service="google" 
          title="Google" 
          color="bg-white text-gray-800" 
          icon={<GoogleIcon />}
          isLoggedIn={logins.google} 
          onClick={() => handleOpenLogin('google')} 
        />

        {/* Microsoft Module */}
        <LoginCard 
          service="microsoft" 
          title="Microsoft" 
          color="bg-[#2f2f2f] text-white" 
          icon={<MicrosoftIcon />}
          isLoggedIn={logins.microsoft} 
          onClick={() => handleOpenLogin('microsoft')} 
        />

        {/* Roblox Module */}
        <LoginCard 
          service="roblox" 
          title="Roblox" 
          color="bg-slate-800 text-white" 
          icon={<RobloxIcon />}
          isLoggedIn={logins.roblox} 
          onClick={() => handleOpenLogin('roblox')} 
        />

      </div>

      <div className="mt-12 z-10 h-20">
        {allLoggedIn ? (
          <button 
            onClick={onComplete}
            className="group relative px-8 py-4 bg-white text-blue-900 font-bold text-xl rounded-full shadow-[0_0_40px_rgba(0,112,209,0.6)] hover:scale-105 transition-all duration-300 animate-float"
          >
            <span className="relative z-10 flex items-center gap-2">
              LAUNCH ADVENTURE
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
            <div className="absolute inset-0 rounded-full bg-white opacity-50 group-hover:animate-ping"></div>
          </button>
        ) : (
          <p className="text-gray-500 text-sm font-mono animate-pulse">
            Waiting for full system synchronization...
          </p>
        )}
      </div>

      {/* Mock Auth Modals */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="animate-float" style={{ animationDuration: '0.3s', animationName: 'fadeIn' }}>
            
            {/* Google Login Modal */}
            {activeModal === 'google' && (
              <div className="bg-white rounded-lg shadow-2xl w-[400px] p-8 text-gray-800">
                <div className="flex justify-center mb-6">
                  <GoogleIcon size={48} />
                </div>
                <h2 className="text-2xl font-medium text-center mb-2">Sign in</h2>
                <p className="text-center text-gray-600 mb-8">to continue to Astro's Quest</p>
                <form onSubmit={handleLoginSubmit} className="space-y-6">
                  <div className="border border-gray-300 rounded px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-all">
                    <label className="text-xs text-gray-600 block">Email or phone</label>
                    <input type="text" className="w-full outline-none text-base text-gray-900" autoFocus />
                  </div>
                  <div className="text-sm text-blue-600 font-medium cursor-pointer">Forgot email?</div>
                  <div className="flex justify-end items-center mt-8 gap-4">
                     <button type="button" onClick={() => setActiveModal(null)} className="text-blue-600 font-medium px-4 py-2 hover:bg-blue-50 rounded">Create account</button>
                     <button 
                        disabled={modalLoading}
                        type="submit" 
                        className="bg-[#1a73e8] text-white px-6 py-2 rounded font-medium hover:bg-[#1557b0] shadow-md transition-colors flex items-center gap-2"
                      >
                        {modalLoading && <Spinner size="sm" color="white" />}
                        Next
                     </button>
                  </div>
                </form>
              </div>
            )}

            {/* Microsoft Login Modal */}
            {activeModal === 'microsoft' && (
              <div className="bg-white shadow-2xl w-[400px] p-8 text-gray-800">
                <div className="mb-4">
                   <MicrosoftIcon size={110} />
                </div>
                <h2 className="text-2xl font-semibold mb-2">Sign in</h2>
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <input 
                      type="text" 
                      placeholder="Email, phone, or Skype" 
                      className="w-full border-b border-gray-600 outline-none py-2 text-base focus:border-[#0067b8] transition-colors placeholder-gray-600" 
                      autoFocus
                    />
                  </div>
                  <div className="text-sm text-gray-600">
                    No account? <span className="text-[#0067b8] hover:underline cursor-pointer">Create one!</span>
                  </div>
                  <div className="flex justify-end mt-8">
                     <button 
                        disabled={modalLoading}
                        type="submit" 
                        className="bg-[#0067b8] text-white px-8 py-2 font-semibold hover:bg-[#005da6] shadow-sm transition-colors flex items-center gap-2"
                      >
                        {modalLoading && <Spinner size="sm" color="white" />}
                        Next
                     </button>
                  </div>
                </form>
              </div>
            )}

            {/* Roblox Login Modal */}
            {activeModal === 'roblox' && (
              <div className="bg-[#191b1d] rounded-lg shadow-2xl w-[360px] p-6 text-white border border-gray-700">
                <div className="flex justify-center mb-8">
                  <RobloxIcon size={60} color="white" />
                </div>
                <h2 className="text-2xl font-bold text-center mb-8">Login to Roblox</h2>
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <input 
                      type="text" 
                      placeholder="Username/Email/Phone" 
                      className="w-full bg-[#232527] border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-white transition-colors outline-none"
                      autoFocus
                    />
                  </div>
                  <div>
                    <input 
                      type="password" 
                      placeholder="Password" 
                      className="w-full bg-[#232527] border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-white transition-colors outline-none"
                    />
                  </div>
                  <button 
                    disabled={modalLoading}
                    type="submit" 
                    className="w-full bg-white text-black font-bold py-3 rounded-lg hover:bg-gray-200 transition-colors mt-4 flex justify-center items-center gap-2"
                  >
                    {modalLoading && <Spinner size="sm" color="black" />}
                    Log In
                  </button>
                </form>
                <div className="text-center mt-6 text-xs text-gray-400">
                   <span className="cursor-pointer hover:underline">Forgot Password or Username?</span>
                </div>
              </div>
            )}

          </div>
          
          {/* Close modal overlay handler (optional) */}
          <div className="absolute inset-0 -z-10" onClick={() => setActiveModal(null)}></div>
        </div>
      )}
    </div>
  );
};

interface LoginCardProps {
  service: string;
  title: string;
  color: string;
  icon: React.ReactNode;
  isLoggedIn: boolean;
  onClick: () => void;
}

const LoginCard: React.FC<LoginCardProps> = ({ service, title, color, icon, isLoggedIn, onClick }) => {
  return (
    <button
      onClick={onClick}
      disabled={isLoggedIn}
      className={`
        relative p-6 rounded-2xl border transition-all duration-500 overflow-hidden group h-48 flex flex-col items-center justify-center gap-4
        ${isLoggedIn 
          ? 'bg-green-500/20 border-green-500/50 shadow-[0_0_20px_rgba(0,255,0,0.2)]' 
          : 'glass-panel hover:bg-white/10 border-white/10 hover:scale-105'}
      `}
    >
      {/* Status Indicator */}
      <div className="absolute top-4 right-4">
        {isLoggedIn ? (
          <div className="w-6 h-6 bg-green-500 rounded-full shadow-[0_0_10px_lime] flex items-center justify-center text-black text-xs font-bold">✓</div>
        ) : (
          <div className="w-3 h-3 bg-red-500 rounded-full opacity-50"></div>
        )}
      </div>

      <div className={`transform transition-all duration-500 ${isLoggedIn ? 'scale-90 opacity-80' : 'scale-100'}`}>
        {icon}
      </div>
      
      <div className="text-center">
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <p className={`text-xs mt-1 font-mono uppercase tracking-wider ${isLoggedIn ? 'text-green-400' : 'text-gray-400'}`}>
          {isLoggedIn ? 'AUTHENTICATED' : 'DISCONNECTED'}
        </p>
      </div>
    </button>
  );
};

// Icons & UI Components

const Spinner: React.FC<{size: 'sm' | 'md', color: 'white' | 'black'}> = ({size, color}) => (
  <svg className={`animate-spin ${size === 'sm' ? 'h-4 w-4' : 'h-8 w-8'} ${color === 'white' ? 'text-white' : 'text-black'}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

const GoogleIcon: React.FC<{size?: number}> = ({size = 40}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.24.81-.6z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const MicrosoftIcon: React.FC<{size?: number}> = ({size = 40}) => (
  <svg width={size} height={size} viewBox="0 0 23 23" xmlns="http://www.w3.org/2000/svg">
    <path fill="#f25022" d="M1 1h10v10H1z"/>
    <path fill="#00a4ef" d="M1 12h10v10H1z"/>
    <path fill="#7fba00" d="M12 1h10v10H12z"/>
    <path fill="#ffb900" d="M12 12h10v10H12z"/>
  </svg>
);

const RobloxIcon: React.FC<{size?: number, color?: string}> = ({size = 40, color = "white"}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
    <path d="M5.63606 0.443604L23.9435 5.4978L18.3583 23.5563L0.0507812 18.5021L5.63606 0.443604ZM9.16092 12.6531L11.9541 13.4243L12.7253 10.6311L9.93208 9.85996L9.16092 12.6531Z" />
  </svg>
);

export default LoginGate;