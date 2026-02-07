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
  MoreVertical
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { AdminRole, AdminUser, SecurityContext, Review } from '../types';

interface AdminDashboardProps {
  onExit: () => void;
}

type ModuleType = 'News' | 'Destinations' | 'Events' | 'Reviews';

interface ModeratedReview extends Review {
  status: 'Pending' | 'Approved' | 'Flagged';
  flagReason?: string;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onExit }) => {
  // --- RBAC & Proxy State ---
  const [currentUser, setCurrentUser] = useState<AdminUser>({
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

  // --- Content State ---
  const [newsList, setNewsList] = useState([
    { id: 1, title: 'Way Kambas Tourism Resumes Full Capacity', author: 'Admin Lampung', status: 'Published', date: '2024-05-24', category: 'Tourism' },
    { id: 2, title: 'New Infrastructure Development in Bakauheni', author: 'Infrastructure Div', status: 'Draft', date: '2024-05-23', category: 'Public' },
    { id: 3, title: 'Top 10 Hidden Beaches in South Lampung', author: 'Tourism Board', status: 'Published', date: '2024-05-21', category: 'Travel' },
  ]);

  const [destinationsList, setDestinationsList] = useState([
    { id: 1, name: 'Pahawang Island', category: 'Beach', rating: 4.9, status: 'Active', description: 'Paradise for snorkelers with crystal clear waters.' },
    { id: 2, name: 'Way Kambas', category: 'Wildlife', rating: 4.8, status: 'Active', description: 'The iconic elephant conservation center.' },
  ]);

  const [reviewsList, setReviewsList] = useState<ModeratedReview[]>([
    { id: 'r1', targetId: 'd1', author: 'Budi S.', rating: 5, comment: 'Tempatnya luar biasa, gajahnya sangat terawat!', date: '24 May 2024', status: 'Approved' },
    { id: 'r2', targetId: 'd2', author: 'Anon123', rating: 1, comment: 'Sangat buruk, jangan ke sini!! SPAM SPAM SPAM', date: '23 May 2024', status: 'Flagged', flagReason: 'Potential Spam Content' },
    { id: 'r3', targetId: 'n1', author: 'Siska K.', rating: 4, comment: 'Acaranya meriah tapi macet banget.', date: '22 May 2024', status: 'Pending' },
  ]);

  const [formType, setFormType] = useState<ModuleType>('News');
  const [formData, setFormData] = useState({ title: '', category: '', status: 'Published', description: '' });

  // Prevent scroll when modal is open
  useEffect(() => {
    if (isModalOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isModalOpen]);

  const permissions = useMemo(() => ({
    canWrite: currentUser.role !== 'ANALYTICS_VIEWER',
    canDelete: currentUser.role === 'SUPER_ADMIN' && securityContext.trustScore > 80,
    canAccessSettings: currentUser.role === 'SUPER_ADMIN',
    canUseAI: (currentUser.role === 'SUPER_ADMIN' || currentUser.role === 'CONTENT_EDITOR') && securityContext.isMfaVerified,
    canModerate: currentUser.role === 'SUPER_ADMIN' || currentUser.role === 'CONTENT_EDITOR',
  }), [currentUser, securityContext]);

  const handleRoleSwitch = (role: AdminRole) => {
    setCurrentUser(prev => ({ ...prev, role }));
    setActiveTab('Overview'); 
  };

  const handleEdit = (item: any, type: ModuleType) => {
    if (!permissions.canWrite) return;
    setEditingItem(item);
    setFormType(type);
    setFormData({ 
      title: item.title || item.name, 
      category: item.category || '', 
      status: item.status || 'Published',
      description: item.description || ''
    });
    setIsModalOpen(true);
  };

  const handleOpenCreate = (type: ModuleType) => {
    if (!permissions.canWrite) return;
    setEditingItem(null);
    setFormType(type);
    setFormData({ title: '', category: '', status: 'Published', description: '' });
    setIsModalOpen(true);
  };

  const handleAiGenerate = async (field: 'title' | 'description') => {
    if (!permissions.canUseAI) return;
    setIsAiGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      let prompt = field === 'title' 
        ? `Generate a catchy tourism title for ${formData.category || 'Lampung'}. Context: ${formData.title}`
        : `Write a compelling 2-sentence description for "${formData.title}" in Lampung.`;
      
      const response = await ai.models.generateContent({ model: "gemini-3-flash-preview", contents: prompt });
      setFormData(prev => ({ ...prev, [field]: response.text?.trim() || '' }));
    } catch (e) {
      console.error(e);
    } finally {
      setIsAiGenerating(false);
    }
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Overview' },
    { icon: Newspaper, label: 'News', roles: ['SUPER_ADMIN', 'CONTENT_EDITOR'] },
    { icon: MapIcon, label: 'Destinations', roles: ['SUPER_ADMIN', 'CONTENT_EDITOR', 'ANALYTICS_VIEWER'] },
    { icon: MessageSquare, label: 'Moderation', roles: ['SUPER_ADMIN', 'CONTENT_EDITOR'] },
    { icon: Settings, label: 'Settings', roles: ['SUPER_ADMIN'] }
  ];

  const filteredNavItems = navItems.filter(item => !item.roles || item.roles.includes(currentUser.role));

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
             <div className="mb-4 px-4 py-3 bg-white rounded-2xl border border-slate-200 shadow-sm">
               <p className="text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Active Identity</p>
               <select 
                  value={currentUser.role}
                  onChange={(e) => handleRoleSwitch(e.target.value as AdminRole)}
                  className="w-full text-xs font-black bg-transparent outline-none cursor-pointer text-blue-900"
               >
                 <option value="SUPER_ADMIN">Super Admin</option>
                 <option value="CONTENT_EDITOR">Editor</option>
                 <option value="ANALYTICS_VIEWER">Viewer</option>
               </select>
             </div>
            <button onClick={onExit} className="w-full flex items-center space-x-4 px-5 py-4 rounded-2xl text-red-500 hover:bg-red-50 transition-all font-bold">
              <LogOut className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="text-sm">Secure Logout</span>}
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col h-full overflow-hidden relative">
          <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl lg:text-2xl font-black text-blue-950 truncate tracking-tight">
                {activeTab}
              </h1>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="hidden sm:flex items-center space-x-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-widest">Trusted</span>
              </div>
              <div className="w-10 h-10 bg-blue-900 rounded-2xl flex items-center justify-center text-white font-black text-xs shadow-lg ring-4 ring-blue-900/10">
                {currentUser.name.split(' ').map(n => n[0]).join('')}
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto no-scrollbar p-5 lg:p-10 pb-32 lg:pb-10">
            <div className="max-w-6xl mx-auto space-y-8">
              {activeTab === 'Overview' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                   {[
                     { l: 'Users', v: '12.4k', i: Users, c: 'bg-blue-50 text-blue-600', trend: '+12%' },
                     { l: 'Content', v: '245', i: Newspaper, c: 'bg-orange-50 text-orange-600', trend: '+4' },
                     { l: 'Flagged', v: reviewsList.filter(r => r.status === 'Flagged').length.toString(), i: Flag, c: 'bg-red-50 text-red-600', trend: 'Critical' },
                     { l: 'Security', v: `${securityContext.trustScore}%`, i: ShieldCheck, c: 'bg-purple-50 text-purple-600', trend: 'Optimal' }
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

              {activeTab === 'Moderation' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Activity Feed</p>
                    <button className="p-3 bg-white border border-slate-200 rounded-xl lg:hidden">
                      <Filter className="w-4 h-4 text-slate-600" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    {reviewsList.map(review => (
                      <div key={review.id} className="bg-white p-6 rounded-[2.25rem] border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6 items-start group">
                        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center font-black text-blue-900 text-sm flex-shrink-0 group-hover:bg-blue-50 transition-colors">
                          {review.author[0]}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-3">
                            <span className="font-black text-blue-950 text-base truncate">{review.author}</span>
                            <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded-md font-bold text-slate-400 uppercase">{review.date}</span>
                          </div>
                          <p className="text-slate-600 text-sm leading-relaxed mb-4 break-words">"{review.comment}"</p>
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-1">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'text-orange-500 fill-current' : 'text-slate-200'}`} />
                              ))}
                            </div>
                            {review.status === 'Flagged' && (
                              <div className="text-red-500 flex items-center space-x-1 text-[10px] font-black uppercase">
                                <AlertTriangle className="w-3 h-3" />
                                <span>Risk: {review.flagReason}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="w-full md:w-auto flex flex-row md:flex-col gap-2 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-slate-100 md:pl-6">
                          <button className="flex-1 md:flex-none p-3 lg:px-6 bg-emerald-500 text-white rounded-xl lg:rounded-2xl transition-all active:scale-95 flex items-center justify-center">
                            <CheckCircle className="w-5 h-5 lg:mr-2" />
                            <span className="hidden lg:block text-xs font-black uppercase">Approve</span>
                          </button>
                          <button className="flex-1 md:flex-none p-3 lg:px-6 bg-red-50 text-red-500 rounded-xl lg:rounded-2xl border border-red-100 hover:bg-red-100 transition-all active:scale-95 flex items-center justify-center">
                            <Trash2 className="w-5 h-5 lg:mr-2" />
                            <span className="hidden lg:block text-xs font-black uppercase">Delete</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(activeTab === 'News' || activeTab === 'Destinations') && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between bg-white p-4 lg:p-6 rounded-[2rem] border border-slate-200 shadow-sm">
                    <div>
                      <h3 className="font-black text-blue-950 text-lg">{activeTab} Manager</h3>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Live Database</p>
                    </div>
                    <button 
                      onClick={() => handleOpenCreate(activeTab as ModuleType)}
                      className="bg-blue-900 text-white px-5 py-3 lg:px-8 lg:py-4 rounded-2xl font-black text-sm flex items-center shadow-xl shadow-blue-900/20 active:scale-95 transition-all"
                    >
                      <Plus className="w-5 h-5 lg:mr-2" /> <span className="hidden sm:block">Add Entry</span>
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-3">
                    {(activeTab === 'News' ? newsList : destinationsList).map((item: any) => (
                      <div key={item.id} className="bg-white p-5 lg:p-6 rounded-[2rem] border border-slate-200 flex items-center justify-between group hover:border-blue-900/30 transition-all hover:shadow-md cursor-pointer" onClick={() => handleEdit(item, activeTab as ModuleType)}>
                        <div className="flex items-center space-x-5 min-w-0 flex-1">
                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${activeTab === 'News' ? 'bg-orange-50 text-orange-500' : 'bg-blue-50 text-blue-600'}`}>
                            {activeTab === 'News' ? <Newspaper className="w-7 h-7" /> : <MapIcon className="w-7 h-7" />}
                          </div>
                          <div className="min-w-0">
                            <div className="text-base font-black text-blue-950 truncate mb-1 pr-4">{item.title || item.name}</div>
                            <div className="flex items-center space-x-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                               <span className="flex items-center text-blue-600/60"><Activity className="w-3 h-3 mr-1" /> {item.status}</span>
                               <span className="hidden sm:inline">•</span>
                               <span className="hidden sm:inline">{item.category}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 flex-shrink-0">
                           <div className="hidden lg:flex items-center space-x-2">
                             <button className="p-3 text-slate-400 hover:text-blue-900 hover:bg-slate-50 rounded-xl transition-all"><Edit3 className="w-5 h-5" /></button>
                             <button className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"><Trash2 className="w-5 h-5" /></button>
                           </div>
                           <div className="lg:hidden p-2 text-slate-300">
                             <ChevronRight className="w-6 h-6" />
                           </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Ultra Mobile Fixed Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-2xl border-t border-slate-200 px-6 py-4 flex justify-between items-center shadow-[0_-20px_40px_rgba(0,0,0,0.05)] z-[100] pb-8">
        {filteredNavItems.slice(0, 4).map(item => (
          <button 
            key={item.label}
            onClick={() => setActiveTab(item.label)}
            className={`relative flex flex-col items-center p-3 transition-all active:scale-75 ${activeTab === item.label ? 'text-blue-900' : 'text-slate-400'}`}
          >
            <item.icon className={`w-6 h-6 mb-1.5 transition-transform ${activeTab === item.label ? 'scale-110' : ''}`} />
            <span className="text-[9px] font-black uppercase tracking-[0.1em]">{item.label.split(' ')[0]}</span>
            {activeTab === item.label && <span className="absolute -top-1 w-1 h-1 bg-blue-900 rounded-full" />}
          </button>
        ))}
        <button onClick={onExit} className="flex flex-col items-center p-3 text-red-500 bg-red-50 rounded-2xl active:scale-90 transition-all">
          <LogOut className="w-6 h-6 mb-1.5" />
          <span className="text-[9px] font-black uppercase tracking-[0.1em]">Exit</span>
        </button>
      </nav>

      {/* Form Bottom Sheet / Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-end lg:items-center justify-center p-0 lg:p-6">
           <div className="absolute inset-0 bg-blue-950/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
           <div className="bg-white w-full max-w-2xl rounded-t-[3.5rem] lg:rounded-[3.5rem] shadow-3xl overflow-hidden animate-in slide-in-from-bottom-32 lg:zoom-in-95 duration-500 max-h-[92vh] flex flex-col relative">
              <div className="px-10 py-8 bg-blue-900 text-white flex items-center justify-between sticky top-0">
                 <div className="flex items-center space-x-4">
                    <div className="p-3 bg-white/10 rounded-2xl"><Edit3 className="w-6 h-6" /></div>
                    <div>
                       <h3 className="font-black text-xl uppercase tracking-tight">
                          {editingItem ? 'Edit Context' : `New ${formType}`}
                       </h3>
                       <p className="text-[10px] font-black text-white/50 uppercase tracking-widest">Administrative Override</p>
                    </div>
                 </div>
                 <button onClick={() => setIsModalOpen(false)} className="p-4 hover:bg-white/10 rounded-full transition-colors active:scale-90"><X className="w-7 h-7" /></button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-10 lg:p-14 no-scrollbar">
                <form className="space-y-10">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                       <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Primary Title</label>
                       {permissions.canUseAI && (
                          <button 
                            type="button" 
                            onClick={() => handleAiGenerate('title')}
                            disabled={isAiGenerating}
                            className="text-[10px] font-black text-orange-600 bg-orange-50 px-4 py-2 rounded-full border border-orange-100 flex items-center active:scale-95 transition-all"
                          >
                            {isAiGenerating ? <Loader2 className="w-3 h-3 mr-2 animate-spin" /> : <Wand2 className="w-3 h-3 mr-2" />} Refine
                          </button>
                       )}
                    </div>
                    <input 
                      type="text" 
                      placeholder="Input value..."
                      className="w-full px-8 py-5 bg-slate-50 border border-slate-200 rounded-[1.5rem] outline-none focus:ring-8 focus:ring-blue-900/5 focus:bg-white focus:border-blue-900 font-bold text-lg transition-all"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-3">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Classification</label>
                        <select 
                            className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold text-sm focus:bg-white transition-all cursor-pointer"
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        >
                            <option value="">Default Selection</option>
                            <option value="Tourism">Tourism</option>
                            <option value="Infrastructure">Infrastructure</option>
                            <option value="Beach">Beach</option>
                            <option value="Culture">Culture</option>
                        </select>
                    </div>
                    <div className="space-y-3">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Publication Status</label>
                        <select 
                            className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold text-sm focus:bg-white transition-all cursor-pointer"
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        >
                            <option value="Published">Published</option>
                            <option value="Draft">Draft</option>
                            <option value="Review">In Review</option>
                        </select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                       <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Extended Narrative</label>
                       {permissions.canUseAI && (
                          <button 
                            type="button" 
                            onClick={() => handleAiGenerate('description')}
                            disabled={isAiGenerating}
                            className="text-[10px] font-black text-blue-600 bg-blue-50 px-4 py-2 rounded-full border border-blue-100 flex items-center active:scale-95 transition-all"
                          >
                            {isAiGenerating ? <Loader2 className="w-3 h-3 mr-2 animate-spin" /> : <Sparkles className="w-3 h-3 mr-2" />} AI Draft
                          </button>
                       )}
                    </div>
                    <textarea 
                      placeholder="Start typing or use AI..."
                      className="w-full px-8 py-6 bg-slate-50 border border-slate-200 rounded-[2rem] outline-none focus:ring-8 focus:ring-blue-900/5 focus:bg-white focus:border-blue-900 font-medium text-sm min-h-[160px] resize-none transition-all"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                  </div>

                  <button type="submit" onClick={(e) => { e.preventDefault(); setIsModalOpen(false); }} className="w-full bg-blue-950 text-white py-6 rounded-[2rem] font-black text-lg hover:bg-blue-900 shadow-2xl shadow-blue-900/20 active:scale-95 transition-all flex items-center justify-center group mb-10 lg:mb-0">
                    <CheckCircle className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform" />
                    Authorize & Synchronize
                  </button>
                </form>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;