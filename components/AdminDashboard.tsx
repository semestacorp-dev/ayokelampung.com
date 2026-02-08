
import React, { useState, useMemo, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Newspaper, 
  Map as MapIcon, 
  Calendar, 
  Users, 
  Settings, 
  LogOut, 
  Search, 
  Plus, 
  TrendingUp, 
  MessageSquare, 
  Trash2, 
  Edit3,
  Sparkles,
  X,
  Star,
  Wand2,
  Loader2,
  ArrowLeft,
  ShieldCheck,
  ShieldAlert,
  Fingerprint,
  Lock,
  Eye,
  Activity,
  UserCheck,
  Flag,
  CheckCircle,
  AlertTriangle,
  Filter,
  FileText,
  ChevronRight,
  MoreVertical,
  Briefcase,
  Building2,
  Users2,
  Globe,
  Award,
  MapPin,
  Plane
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { AdminRole, AdminUser, SecurityContext, Review, Partner, PartnerType } from '../types';

interface AdminDashboardProps {
  onExit: () => void;
}

type ModuleType = 'News' | 'Destinations' | 'Events' | 'Reviews' | 'Partnerships';

interface ModeratedReview extends Review {
  status: 'Pending' | 'Approved' | 'Flagged';
  flagReason?: string;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onExit }) => {
  const [currentUser] = useState<AdminUser>({
    id: 'admin-01',
    name: 'Rian Putra',
    role: 'SUPER_ADMIN',
  });

  const [securityContext] = useState<SecurityContext>({
    ip: '103.156.12.88',
    location: 'Bandar Lampung, ID',
    trustScore: 92,
    isMfaVerified: true,
  });

  const [activeTab, setActiveTab] = useState('Overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  // --- Partnerships State ---
  const [partners, setPartners] = useState<Partner[]>([
    { id: 'p_garuda', name: 'Garuda Indonesia', type: 'Corporate', region: 'Global', status: 'Active', joinDate: '2024-05-24', contactEmail: 'partnership@garuda-indonesia.com' },
    { id: 'p_traveloka', name: 'Traveloka', type: 'Corporate', region: 'ASEAN', status: 'Active', joinDate: '2023-10-15', contactEmail: 'business@traveloka.com' },
    { id: 'p1', name: 'Dinas Pariwisata Kota Bandar Lampung', type: 'Dinas', region: 'Bandar Lampung', status: 'Active', joinDate: '2023-01-10', contactEmail: 'dispar@bandarlampung.go.id' },
    { id: 'p2', name: 'Dinas Pariwisata Lampung Selatan', type: 'Dinas', region: 'Lampung Selatan', status: 'Active', joinDate: '2023-01-12', contactEmail: 'wisata@lamsel.go.id' },
    { id: 'p5', name: 'Sumatra Adventures Co.', type: 'Corporate', status: 'Active', joinDate: '2024-01-20', contactEmail: 'partnership@sumatra.co' },
    { id: 'p9', name: 'Puncak Mas Venue', type: 'Venue', region: 'Bandar Lampung', status: 'Active', joinDate: '2024-03-01', contactEmail: 'marketing@puncakmas.id' },
  ]);

  const [reviewsList, setReviewsList] = useState<ModeratedReview[]>([
    { id: 'r1', targetId: 'd1', author: 'Budi S.', rating: 5, comment: 'Tempatnya luar biasa, gajahnya sangat terawat!', date: '24 May 2024', status: 'Approved' },
    { id: 'r2', targetId: 'd2', author: 'Anon123', rating: 1, comment: 'Sangat buruk, jangan ke sini!! SPAM SPAM SPAM', date: '23 May 2024', status: 'Flagged', flagReason: 'Potential Spam Content' },
  ]);

  const [partnerFilter, setPartnerFilter] = useState<PartnerType | 'All'>('All');

  const filteredPartners = useMemo(() => {
    return partnerFilter === 'All' ? partners : partners.filter(p => p.type === partnerFilter);
  }, [partners, partnerFilter]);

  const permissions = useMemo(() => ({
    canWrite: currentUser.role !== 'ANALYTICS_VIEWER',
    canDelete: currentUser.role === 'SUPER_ADMIN' && securityContext.trustScore > 80,
    canModerate: currentUser.role === 'SUPER_ADMIN' || currentUser.role === 'CONTENT_EDITOR',
    canManagePartners: currentUser.role === 'SUPER_ADMIN',
  }), [currentUser, securityContext]);

  const navItems = [
    { icon: LayoutDashboard, label: 'Overview' },
    { icon: Newspaper, label: 'News', roles: ['SUPER_ADMIN', 'CONTENT_EDITOR'] },
    { icon: Award, label: 'Partnerships', roles: ['SUPER_ADMIN'] },
    { icon: MessageSquare, label: 'Moderation', roles: ['SUPER_ADMIN', 'CONTENT_EDITOR'] },
    { icon: Settings, label: 'Settings', roles: ['SUPER_ADMIN'] }
  ];

  const filteredNavItems = navItems.filter(item => !item.roles || item.roles.includes(currentUser.role));

  const handleApproveReview = (id: string) => {
    setReviewsList(prev => prev.map(r => r.id === id ? { ...r, status: 'Approved' } : r));
  };

  const handleFlagReview = (id: string) => {
    const reason = window.prompt('Reason for flagging:');
    if (reason) setReviewsList(prev => prev.map(r => r.id === id ? { ...r, status: 'Flagged', flagReason: reason } : r));
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans text-slate-900">
      <div className="flex flex-1 overflow-hidden h-screen">
        {/* Desktop Sidebar */}
        <aside className={`hidden lg:flex flex-col h-full transition-all duration-500 bg-white border-r border-slate-200 ${sidebarOpen ? 'w-72' : 'w-24'}`}>
          <div className="p-8 mb-8 flex items-center justify-between">
            {sidebarOpen && (
              <div className="text-xl font-black text-blue-950 flex items-center tracking-tighter">
                AYO<span className="text-sm text-orange-500 ml-1">ADMIN</span>
              </div>
            )}
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2.5 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
              <Activity className="w-5 h-5 text-blue-900" />
            </button>
          </div>

          <div className="px-4 flex-1 space-y-2 overflow-y-auto no-scrollbar">
            {filteredNavItems.map((item) => (
              <button
                key={item.label}
                onClick={() => setActiveTab(item.label)}
                className={`w-full flex items-center space-x-4 px-5 py-4 rounded-[1.25rem] transition-all duration-300 group ${
                  activeTab === item.label 
                    ? 'bg-blue-900 text-white shadow-xl shadow-blue-900/20 scale-[1.02]' 
                    : 'text-slate-400 hover:bg-slate-50 hover:text-blue-950'
                }`}
              >
                <item.icon className={`w-6 h-6 flex-shrink-0 transition-transform group-active:scale-90 ${activeTab === item.label ? 'text-white' : 'text-slate-400'}`} />
                {sidebarOpen && <span className="text-sm font-bold truncate">{item.label}</span>}
              </button>
            ))}
          </div>

          <div className="p-4 border-t border-slate-100 bg-slate-50/50">
            <button onClick={onExit} className="w-full flex items-center space-x-4 px-5 py-4 rounded-2xl text-red-500 hover:bg-red-50 transition-all font-bold">
              <LogOut className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="text-sm">Secure Logout</span>}
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col h-full overflow-hidden relative">
          <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm">
            <h1 className="text-xl lg:text-2xl font-black text-blue-950 truncate tracking-tight">{activeTab}</h1>
            <div className="flex items-center space-x-3">
              <div className="hidden sm:flex items-center space-x-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-widest">Authenticated Superuser</span>
              </div>
              <div className="w-10 h-10 bg-blue-900 rounded-2xl flex items-center justify-center text-white font-black text-xs shadow-lg">RP</div>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto no-scrollbar p-5 lg:p-10 pb-32 lg:pb-10">
            <div className="max-w-6xl mx-auto space-y-8">
              
              {activeTab === 'Overview' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                   {[
                     { l: 'Joint Partners', v: partners.length.toString(), i: Award, c: 'bg-orange-50 text-orange-600', trend: 'Global Network' },
                     { l: 'Pending Tasks', v: reviewsList.filter(r => r.status === 'Pending').length.toString(), i: MessageSquare, c: 'bg-blue-50 text-blue-600', trend: 'Critical' },
                     { l: 'Authority', v: '15 Regions', i: Globe, c: 'bg-emerald-50 text-emerald-600', trend: 'Verified' },
                     { l: 'System Health', v: '98%', i: Activity, c: 'bg-purple-50 text-purple-600', trend: 'Optimal' }
                   ].map((s, idx) => (
                     <div key={idx} className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group">
                        <div className="flex justify-between items-start mb-6">
                           <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${s.c} group-hover:scale-110 transition-transform`}>
                              <s.i className="w-6 h-6" />
                           </div>
                           <span className="text-[10px] font-black px-2 py-1 rounded-lg bg-slate-50 text-slate-400 uppercase tracking-tighter">{s.trend}</span>
                        </div>
                        <div>
                          <div className="text-3xl font-black text-blue-950 mb-1">{s.v}</div>
                          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">{s.l}</div>
                        </div>
                     </div>
                   ))}
                </div>
              )}

              {activeTab === 'Partnerships' && (
                <div className="space-y-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-6 rounded-[2.5rem] border border-slate-200 shadow-sm">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center">
                        <Award className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-black text-blue-950 text-lg leading-tight">Partnership Ecosystem</h3>
                        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Strategic Global Alliances</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {['All', 'Dinas', 'Venue', 'Corporate', 'Affiliate'].map(type => (
                        <button 
                          key={type}
                          onClick={() => setPartnerFilter(type as any)}
                          className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                            partnerFilter === type ? 'bg-blue-900 text-white shadow-lg' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredPartners.map(partner => (
                      <div key={partner.id} className="bg-white p-6 rounded-[2.25rem] border border-slate-200 hover:border-blue-900/30 transition-all group flex items-start space-x-5">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                          partner.name.includes('Garuda') ? 'bg-blue-950 text-white' :
                          partner.name.includes('Traveloka') ? 'bg-blue-100 text-blue-600' :
                          partner.type === 'Dinas' ? 'bg-blue-50 text-blue-600' :
                          partner.type === 'Venue' ? 'bg-emerald-50 text-emerald-600' :
                          'bg-slate-50 text-slate-500'
                        }`}>
                          {partner.name.includes('Garuda') ? <Plane className="w-7 h-7" /> :
                           partner.type === 'Venue' ? <MapPin className="w-7 h-7" /> :
                           partner.type === 'Dinas' ? <Building2 className="w-7 h-7" /> :
                           <Briefcase className="w-7 h-7" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-black text-blue-950 truncate pr-2 group-hover:text-blue-700 transition-colors">{partner.name}</h4>
                            <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-md ${
                              partner.status === 'Active' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                            }`}>{partner.status}</span>
                          </div>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-3">
                            {partner.type} • {partner.region}
                          </p>
                          <div className="flex items-center justify-between pt-3 border-t border-slate-50">
                            <span className="text-[9px] font-bold text-slate-400 truncate max-w-[150px]">{partner.contactEmail}</span>
                            <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button className="p-2 text-slate-400 hover:text-blue-900"><Edit3 className="w-4 h-4" /></button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 bg-blue-900/5 p-8 rounded-[3rem] border border-blue-900/10">
                    <div className="flex items-center space-x-4 mb-6">
                       <div className="w-10 h-10 bg-blue-900 text-white rounded-xl flex items-center justify-center">
                          <ShieldCheck className="w-5 h-5" />
                       </div>
                       <div>
                          <h4 className="font-black text-blue-950 uppercase text-xs tracking-widest">Verified Provincial Mandate</h4>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Joint Partnership covering 15 regional authorities</p>
                       </div>
                    </div>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                      {['Balam', 'Metro', 'Lamsel', 'Lamteng', 'Lamtim', 'Pesawaran', 'Pesibar', 'Tanggamus', 'Pringsewu', 'Lambar', 'Lamura', 'Way Kanan', 'Mesuji', 'Tulang Bawang', 'Tubaba'].map(loc => (
                        <div key={loc} className="bg-white/50 px-4 py-2 rounded-xl text-center border border-white text-[9px] font-black text-blue-900 uppercase tracking-tighter">
                           {loc} Official
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Mobile Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-2xl border-t border-slate-200 px-6 py-4 flex justify-around items-center z-[100] pb-8">
        {filteredNavItems.slice(0, 4).map(item => (
          <button key={item.label} onClick={() => setActiveTab(item.label)} className={`flex flex-col items-center p-2 ${activeTab === item.label ? 'text-blue-900' : 'text-slate-400'}`}>
            <item.icon className="w-6 h-6 mb-1" />
            <span className="text-[8px] font-black uppercase tracking-widest">{item.label.split(' ')[0]}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default AdminDashboard;
