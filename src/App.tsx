/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Home, 
  CheckCircle2, 
  ScanLine, 
  Trophy, 
  User, 
  Bell, 
  Flame, 
  Lightbulb, 
  Leaf, 
  Recycle, 
  Heart, 
  MessageCircle, 
  Share2, 
  TrendingUp, 
  Droplets, 
  Zap, 
  MapPin,
  ChevronRight,
  LogOut,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Mock Data ---

const POSTS = [
  {
    id: 1,
    user: 'Sarah Jenkins',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    time: '2 jam yang lalu',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&h=400&fit=crop',
    tags: ['DAUR ULANG', 'PENCAPAIAN'],
    content: 'Baru saja menyelesaikan bulan pertama belanja tanpa sampah plastik! Menghemat sekitar 4kg plastik. 🌿✨',
    likes: 242,
    comments: 18,
  },
  {
    id: 2,
    user: 'Marcus Thorne',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    time: '5 jam yang lalu',
    content: '"Perubahan kecil pada akhirnya menghasilkan perbedaan besar. Mengganti perjalanan ke kantor dengan bersepeda hari ini!"',
    likes: 89,
    comments: 4,
  }
];

const LEADERBOARD = [
  { id: 1, name: 'Elena R.', xp: '2.450', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', trend: 'up' },
  { id: 2, name: 'Alex Kim', xp: '2.120', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
  { id: 3, name: 'David Lo.', xp: '1.980', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
];

const REWARDS = [
  { id: 1, name: 'Kit Berkelanjutan', points: 500, description: 'Tukar dengan peralatan travel bambu dan tas belanja organik.', image: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=400&h=250&fit=crop' },
  { id: 2, name: '$20 Belanja Organik', points: 1200, description: 'Kode diskon untuk mitra pasar eco lokal manapun.', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=250&fit=crop' },
];

// --- Views ---

const DashboardView = () => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-12"
  >
    {/* Page Title Editorial Style */}
    <div>
      <span className="editorial-label block mb-2 transition-all hover:translate-x-1 cursor-default">Today's Brief</span>
      <h2 className="text-6xl font-black leading-[0.9]">Green<br/>Standard</h2>
    </div>

    {/* Streak Card - Editorial Style */}
    <section className="bg-primary text-white rounded-3xl p-8 relative overflow-hidden shadow-2xl flex flex-col justify-between aspect-[4/3] group">
      <div className="relative z-10 transition-transform duration-700 group-hover:translate-x-2">
        <p className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-60 mb-8">Performance Metric</p>
        <h2 className="text-7xl font-black leading-none tracking-tighter tabular-nums">14</h2>
        <p className="text-sm font-bold uppercase tracking-widest mt-2 border-t border-white/20 pt-4 inline-block">Day Streak</p>
      </div>
      <div className="relative z-10 mt-auto opacity-50 group-hover:opacity-100 transition-opacity">
        <p className="text-xs max-w-[150px]">You are currently in the top 5% of weekly savers.</p>
      </div>
      <Flame className="absolute -bottom-8 -right-8 size-48 opacity-10 rotate-12 group-hover:rotate-45 transition-transform duration-[2000ms]" />
    </section>

    {/* Tips Section - Grid Editorial */}
    <section className="space-y-4">
      <h3 className="text-sm editorial-label border-b border-primary/10 pb-2">Insights</h3>
      <div className="grid grid-cols-1 gap-4">
        <div className="flex flex-col gap-6 p-6 glass-card rounded-2xl hover:bg-primary hover:text-white transition-all group cursor-pointer">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-secondary/10 rounded-lg group-hover:bg-white/10">
              <Lightbulb className="text-secondary group-hover:text-white" size={24} />
            </div>
            <span className="text-[10px] font-bold opacity-30 group-hover:opacity-50 tracking-[0.2em]">CASE_01</span>
          </div>
          <div className="space-y-1">
            <p className="font-black text-lg uppercase tracking-tight">Energy Saving</p>
            <p className="text-sm opacity-60 group-hover:opacity-80">Transition to LED solutions to mitigate consumption by 75%.</p>
          </div>
        </div>
      </div>
    </section>

    {/* Feed Section - Editorial Cards */}
    <section className="space-y-12 pb-12">
      <div className="flex items-center justify-between border-b border-primary/5 pb-4">
        <h3 className="text-lg font-black tracking-tight uppercase">Archive</h3>
        <div className="flex gap-4 text-[10px] font-bold uppercase tracking-widest">
          <button className="underline decoration-secondary decoration-2 underline-offset-8">Following</button>
          <button className="opacity-30 hover:opacity-100 transition-opacity">Global</button>
        </div>
      </div>

      {POSTS.map(post => (
        <article key={post.id} className="space-y-6 group">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="size-8 rounded-full overflow-hidden border border-primary/10 grayscale group-hover:grayscale-0 transition-all duration-700">
                <img src={post.avatar} className="size-full object-cover" />
              </div>
              <p className="font-bold text-[10px] uppercase tracking-[0.2em]">{post.user}</p>
            </div>
            <span className="text-[10px] opacity-30 font-bold tabular-nums">{post.time}</span>
          </div>
          
          {post.image && (
            <div className="rounded-3xl overflow-hidden border border-primary/5 relative aspect-square">
              <img src={post.image} className="size-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000" />
              {post.tags && (
                <div className="absolute bottom-6 left-6 flex gap-2">
                   {post.tags.map(tag => (
                     <span key={tag} className="bg-primary/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest text-white shadow-xl">
                       {tag}
                     </span>
                   ))}
                </div>
              )}
            </div>
          )}
          
          <div className="space-y-6">
            <p className="text-2xl font-medium leading-tight tracking-tight text-primary/80 group-hover:text-primary transition-colors">{post.content}</p>
            <div className="flex items-center gap-8 pt-4 border-t border-primary/5">
              <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest opacity-40 hover:opacity-100 transition-all">
                <Heart size={14} className="group-hover:text-rose-500 transition-colors" /> {post.likes}
              </button>
              <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest opacity-40 hover:opacity-100 transition-all">
                <MessageCircle size={14} /> {post.comments}
              </button>
            </div>
          </div>
        </article>
      ))}
    </section>
  </motion.div>
);

const HabitsView = () => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.98 }}
    animate={{ opacity: 1, scale: 1 }}
    className="space-y-8"
  >
    <div className="space-y-2">
      <span className="editorial-label">Daily Logistics</span>
      <h1 className="text-6xl font-black tracking-tighter uppercase leading-[0.85]">Routine<br/>Directory</h1>
    </div>

    <div className="grid grid-cols-2 gap-4">
      <div className="bg-primary text-white p-6 rounded-3xl flex flex-col justify-between aspect-square">
        <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-50">Status</p>
        <p className="text-4xl font-black">75%</p>
        <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
          <div className="h-full bg-white w-3/4"></div>
        </div>
      </div>
      <div className="glass-card p-6 rounded-3xl flex flex-col justify-between aspect-square">
        <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30">Streak</p>
        <p className="text-4xl font-black tabular-nums">12</p>
        <p className="text-[8px] font-black uppercase tracking-widest opacity-50">Active Days</p>
      </div>
    </div>

    <div className="space-y-2">
      <h3 className="editorial-label py-2 border-b border-primary/10">Active Tasks</h3>
      {['Gunakan tumblr', 'Jalan kaki 30 mnt', 'Pilah sampah'].map((habit, i) => (
        <div key={habit} className="group flex items-center justify-between py-6 border-b border-primary/5 hover:px-2 transition-all cursor-pointer">
           <div className="flex items-center gap-6">
             <div className={`size-6 border-2 flex items-center justify-center rounded-sm transition-colors ${i === 0 ? 'bg-primary border-primary text-white' : 'border-primary/20'}`}>
               {i === 0 && <CheckCircle2 size={14} />}
             </div>
             <p className="text-lg font-bold tracking-tight">{habit}</p>
           </div>
           <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40 group-hover:opacity-100">+{i === 1 ? '25' : '15'} XP</span>
        </div>
      ))}
    </div>

    <button className="w-full py-6 rounded-full text-xs font-black uppercase tracking-widest border border-primary/10 hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-4">
      <Plus size={16} /> New Entry
    </button>
  </motion.div>
);

const ScanView = () => (
  <div className="fixed inset-0 bg-background z-50 flex flex-col">
    <div className="flex-grow relative flex items-center justify-center overflow-hidden">
      <img src="https://images.unsplash.com/photo-1528190336454-13cd56b45b5a?w=800&q=80" className="absolute inset-0 w-full h-full object-cover grayscale opacity-20" />
      <div className="relative size-72 border border-primary/20 flex flex-col items-center justify-center">
        <div className="absolute inset-0 border-[40px] border-background animate-pulse"></div>
        <div className="editorial-label bg-white px-8 py-3 dark-border shadow-2xl z-10 transition-transform hover:scale-110 cursor-pointer">Live Processor</div>
      </div>
    </div>
    
    <div className="bg-white px-8 py-12 space-y-10">
      <div className="flex flex-col items-start gap-4">
        <span className="editorial-label">Detected Object</span>
        <h3 className="text-5xl font-black uppercase tracking-tighter leading-none">Plastik<br/>PET.01</h3>
        <p className="text-xs font-black text-secondary tracking-[0.3em] uppercase">100% Recyclable Material</p>
      </div>
      <div className="py-6 border-y border-primary/5 space-y-2">
        <p className="text-[10px] font-black opacity-30 tracking-[0.4em] uppercase">Standard Protocol</p>
        <p className="text-lg font-medium leading-snug">Rinse residues, compress volume, and deposit into the specified azure receptacle.</p>
      </div>
      <button className="w-full bg-primary text-white py-6 rounded-full font-black uppercase tracking-[0.2em] text-xs shadow-2xl active:scale-95 transition-all">
        Log Entry (+15 XP)
      </button>
    </div>
  </div>
);

const RewardsView = () => (
  <motion.div 
    initial={{ opacity: 0, x: 10 }}
    animate={{ opacity: 1, x: 0 }}
    className="space-y-14"
  >
    <div className="bg-primary-container p-10 rounded-[40px] shadow-sm relative overflow-hidden flex flex-col justify-between aspect-square">
      <div className="relative z-10">
        <p className="editorial-label mb-8">Asset Valuation</p>
        <div className="space-y-2">
          <h1 className="text-7xl font-black tracking-tighter tabular-nums leading-none">2.450</h1>
          <p className="text-xl font-medium italic serif opacity-50">Points Accrued</p>
        </div>
      </div>
      <div className="relative z-10 space-y-1">
        <p className="text-[8px] font-black uppercase tracking-[0.4em] opacity-40">Classification</p>
        <p className="text-sm font-bold uppercase tracking-widest">Forest Protector • Tier 12</p>
      </div>
      <Trophy className="absolute -bottom-10 -right-10 size-64 opacity-[0.03] rotate-12" />
    </div>

    <section>
      <div className="flex justify-between items-end mb-8 border-b border-primary/10 pb-4">
        <h3 className="text-xl font-black uppercase tracking-tight">Accreditations</h3>
        <button className="editorial-label underline">Archive</button>
      </div>
      <div className="flex gap-8 overflow-x-auto no-scrollbar pb-2">
        {['Penanam Pohon', 'Pahlawan Sampah', 'Pecinta Air'].map((badge, i) => (
          <div key={badge} className="flex-shrink-0 w-28 flex flex-col items-center gap-4">
            <div className="size-24 rounded-full glass-card flex items-center justify-center border-2 border-primary/5 p-1 group">
              <div className={`size-full rounded-full flex items-center justify-center text-white grayscale transition-all group-hover:grayscale-0 ${i === 0 ? 'bg-green-600' : i === 1 ? 'bg-primary' : 'bg-primary-light'}`}>
                {i === 0 ? <Leaf size={32} /> : i === 1 ? <Recycle size={32} /> : <Droplets size={32} />}
              </div>
            </div>
            <p className="text-[9px] font-black text-center uppercase tracking-[0.2em] opacity-60">{badge}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="space-y-10">
      <h3 className="text-xl font-black uppercase tracking-tight">Marketplace</h3>
      <div className="grid grid-cols-1 gap-12">
        {REWARDS.map((reward, i) => (
          <div key={reward.id} className="space-y-6 group">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-primary/5">
              <img src={reward.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" />
              <div className="absolute top-6 left-6 bg-white px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-widest shadow-2xl">
                {reward.points} XP
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <h4 className="text-3xl font-black tracking-tight uppercase leading-none">{reward.name}</h4>
                <span className="text-[10px] font-bold opacity-20">#0{i+1}</span>
              </div>
              <p className="text-lg opacity-60 leading-snug">{reward.description}</p>
              <button className="bg-primary text-white px-10 py-5 rounded-full text-[10px] uppercase tracking-[0.3em] font-black active:scale-95 transition-all shadow-xl">Redeem Voucher</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  </motion.div>
);

const ProfileView = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="space-y-12"
  >
    <section className="flex flex-col items-center text-center">
      <div className="relative mb-8">
        <div className="size-32 rounded-full border border-primary/5 p-2 bg-white shadow-2xl">
          <img src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&h=200&fit=crop" className="size-full rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
        </div>
        <button className="absolute bottom-1 right-1 size-8 bg-primary text-white rounded-full border-4 border-background flex items-center justify-center shadow-lg active:scale-90 transition-transform">
          <Plus size={16} />
        </button>
      </div>
      <div className="space-y-1">
        <h2 className="text-4xl font-black tracking-tight uppercase">Alex Rivera</h2>
        <p className="editorial-label">Sustainable Advocate • Tier 12</p>
      </div>
      <div className="flex gap-4 mt-8">
        <span className="bg-primary text-white text-[8px] font-black px-6 py-2 rounded-full uppercase tracking-[0.3em] shadow-xl">Elite Member</span>
        <span className="bg-primary-container text-primary text-[8px] font-black px-6 py-2 rounded-full uppercase tracking-[0.3em]">14 Day Streak</span>
      </div>
    </section>

    <div className="grid grid-cols-2 gap-4">
      <div className="bg-white border border-primary/5 p-8 rounded-3xl space-y-4 hover:border-secondary/20 transition-colors">
        <Zap className="text-secondary opacity-40 shrink-0" size={24} />
        <div>
          <p className="text-4xl font-black tabular-nums">128</p>
          <p className="text-[10px] uppercase font-black tracking-[0.3em] opacity-30 mt-1">Savings</p>
        </div>
      </div>
      <div className="bg-white border border-primary/5 p-8 rounded-3xl space-y-4 hover:border-secondary/20 transition-colors">
        <TrendingUp className="text-secondary opacity-40 shrink-0" size={24} />
        <div>
          <p className="text-4xl font-black tabular-nums">4.2k</p>
          <p className="text-[10px] uppercase font-black tracking-[0.3em] opacity-30 mt-1">Total Pts</p>
        </div>
      </div>
    </div>

    <section className="bg-white border border-primary/5 rounded-[32px] overflow-hidden p-2">
      {[
        { icon: User, label: 'Profile settings' },
        { icon: Bell, label: 'Notifications' },
        { icon: LogOut, label: 'Sign out', danger: true }
      ].map((item, i) => (
        <button key={item.label} className={`w-full flex items-center justify-between p-6 hover:bg-background transition-all rounded-2xl group ${item.danger ? 'text-rose-500' : ''}`}>
          <div className="flex items-center gap-6">
             <div className={`size-10 rounded-xl flex items-center justify-center transition-colors ${item.danger ? 'bg-rose-50' : 'bg-primary-container/50 group-hover:bg-white'}`}>
               <item.icon size={18} strokeWidth={2.5} />
             </div>
             <span className="text-xs font-black uppercase tracking-[0.2em]">{item.label}</span>
          </div>
          {!item.danger && <ChevronRight size={18} className="opacity-20 group-hover:translate-x-1 transition-transform" />}
        </button>
      ))}
    </section>
  </motion.div>
);

// --- Main App Component ---

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isScanning, setIsScanning] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <DashboardView />;
      case 'habits': return <HabitsView />;
      case 'rewards': return <RewardsView />;
      case 'profile': return <ProfileView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <header className="flex justify-between items-center px-6 py-8 border-b border-primary/10 sticky top-0 bg-background/80 backdrop-blur-md z-40">
        <div className="text-xl font-black tracking-tighter uppercase">Eco.Track</div>
        <div className="flex space-x-6">
          <button className="relative">
            <Bell size={20} className="text-primary" />
            <span className="absolute top-0 right-0 size-2 bg-secondary rounded-full border-2 border-background"></span>
          </button>
          <div className="w-8 h-8 rounded-full border border-primary/20 flex items-center justify-center text-[10px] uppercase font-bold overflow-hidden bg-white shadow-sm">
            <img src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop" className="size-full object-cover" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-6 pt-12">
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 px-6 pb-10">
        <div className="max-w-md mx-auto bg-primary text-white rounded-full px-4 py-4 flex justify-around items-center shadow-2xl">
          {[
            { id: 'home', icon: Home, label: 'Home' },
            { id: 'habits', icon: CheckCircle2, label: 'Habits' },
            { id: 'scan', icon: ScanLine, label: 'Scan' },
            { id: 'rewards', icon: Trophy, label: 'Ecom' },
            { id: 'profile', icon: User, label: 'Me' }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'scan') setIsScanning(true);
                else setActiveTab(item.id);
              }}
              className={`flex flex-col items-center justify-center transition-all ${
                activeTab === item.id && item.id !== 'scan' ? 'text-white' : 'text-white/40'
              }`}
            >
              <div className={`p-1.5 rounded-full ${activeTab === item.id && item.id !== 'scan' ? 'bg-white/10' : ''}`}>
                <item.icon size={20} strokeWidth={activeTab === item.id ? 2.5 : 2} />
              </div>
              <span className="text-[8px] font-black mt-1 uppercase tracking-[0.2em]">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Scan Modal Overlay */}
      <AnimatePresence>
        {isScanning && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50"
          >
            <div onClick={() => setIsScanning(false)} className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
            <div className="relative h-full flex flex-col">
              <div className="p-4 flex justify-end">
                <button 
                  onClick={() => setIsScanning(false)}
                  className="size-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white"
                >
                  ✕
                </button>
              </div>
              <ScanView />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

