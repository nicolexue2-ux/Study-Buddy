import React from 'react';
import { 
  LayoutDashboard, 
  Timer, 
  BookOpen, 
  Calendar, 
  ListTodo, 
  BarChart2, 
  Settings, 
  Target,
  Flame,
  Clock,
  BookMarked,
  MoreVertical,
  ChevronRight,
  Quote
} from 'lucide-react';

export default function FocusDark() {
  return (
    <div className="min-h-screen flex bg-[#100D1B] text-slate-200 font-sans selection:bg-[#7C5CFF]/30 selection:text-white">
      
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-[#141221] flex flex-col justify-between shrink-0">
        <div>
          <div className="p-6">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-[#7C5CFF] to-[#A389FF] bg-clip-text text-transparent flex items-center gap-2">
              Study Buddy! <span className="text-xl">📖</span>
            </h1>
          </div>
          
          <nav className="px-3 space-y-1 mt-4">
            <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" isActive />
            <NavItem icon={<Timer size={18} />} label="Timer" />
            <NavItem icon={<BookOpen size={18} />} label="Study Sessions" />
            <NavItem icon={<Calendar size={18} />} label="Calendar" />
            <NavItem icon={<ListTodo size={18} />} label="Homework / To Do" />
            <NavItem icon={<BarChart2 size={18} />} label="Statistics" />
            <NavItem icon={<Settings size={18} />} label="Settings" />
          </nav>
        </div>

        <div className="p-4 m-4 rounded-xl bg-white/[0.03] border border-white/5 flex items-center gap-3 backdrop-blur-sm">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7C5CFF] to-[#6546E8] flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(124,92,255,0.3)]">
            N
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">Nicole</p>
            <p className="text-xs text-slate-400 truncate">Student</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto p-8 space-y-8">
          
          {/* Header */}
          <header className="flex items-end justify-between">
            <div>
              <p className="text-[#7C5CFF] font-medium tracking-wide text-sm mb-1 uppercase">Friday, July 24, 2026</p>
              <h2 className="text-4xl font-bold text-white tracking-tight flex items-center gap-3">
                Good Evening! 🌙
              </h2>
              <p className="text-slate-400 mt-2 text-lg">Let's get some studying done!</p>
            </div>
            
            <button className="h-10 px-5 rounded-full bg-[#7C5CFF]/10 text-[#7C5CFF] font-medium border border-[#7C5CFF]/20 hover:bg-[#7C5CFF]/20 transition-colors flex items-center gap-2">
              <Timer size={16} />
              Start Quick Timer
            </button>
          </header>

          <div className="grid grid-cols-12 gap-6">
            
            {/* Left Column */}
            <div className="col-span-8 space-y-6">
              
              {/* Goal Hero Card */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1E1933] to-[#141221] border border-white/5 p-8 shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#7C5CFF] rounded-full mix-blend-screen filter blur-[100px] opacity-20 pointer-events-none"></div>
                
                <div className="relative z-10 flex items-start justify-between">
                  <div className="space-y-4 max-w-lg">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C5CFF]/10 text-[#7C5CFF] text-sm font-medium border border-[#7C5CFF]/20">
                      <Target size={14} />
                      Today's Goal 🎯
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white">Complete 4 hours of focused study</h3>
                    
                    <div className="space-y-2 pt-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Progress</span>
                        <span className="font-bold text-white">2h 15m / 4h</span>
                      </div>
                      <div className="h-2.5 w-full bg-[#100D1B] rounded-full overflow-hidden shadow-inner">
                        <div className="h-full bg-gradient-to-r from-[#6546E8] to-[#9D84FF] w-[56%] rounded-full shadow-[0_0_10px_rgba(124,92,255,0.8)]"></div>
                      </div>
                    </div>
                  </div>
                  
                  <button className="px-4 py-2 rounded-lg bg-white text-[#100D1B] font-bold text-sm hover:bg-slate-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.15)]">
                    Set New Goal
                  </button>
                </div>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-6">
                <StatCard 
                  icon={<Flame size={20} className="text-orange-400" />} 
                  label="Current Streak" 
                  value="3 Days" 
                  glowColor="rgba(251, 146, 60, 0.15)"
                />
                <StatCard 
                  icon={<BookMarked size={20} className="text-blue-400" />} 
                  label="Total Study Time" 
                  value="12 Hours" 
                  glowColor="rgba(96, 165, 250, 0.15)"
                />
                <StatCard 
                  icon={<Clock size={20} className="text-emerald-400" />} 
                  label="Today's Session" 
                  value="2 Sessions" 
                  glowColor="rgba(52, 211, 153, 0.15)"
                />
              </div>

              {/* Recent Sessions */}
              <div className="rounded-2xl bg-[#171425] border border-white/5 overflow-hidden">
                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    📚 Recent Study Sessions
                  </h3>
                  <button className="text-sm text-[#7C5CFF] hover:text-[#A389FF] font-medium transition-colors">
                    View All
                  </button>
                </div>
                <div className="p-2">
                  <SessionRow subject="AP Calculus BC" duration="1h 30m" date="Today, 4:00 PM" />
                  <SessionRow subject="World History" duration="45m" date="Yesterday, 7:15 PM" />
                  <SessionRow subject="Biology" duration="1h 15m" date="Jul 22, 5:30 PM" />
                </div>
              </div>
              
            </div>

            {/* Right Column */}
            <div className="col-span-4 space-y-6">
              
              {/* Motivation */}
              <div className="rounded-2xl bg-[#171425] border border-white/5 p-6 relative overflow-hidden group">
                <Quote className="absolute top-4 right-4 text-white/5 w-24 h-24 -rotate-12 transition-transform group-hover:rotate-0 duration-500" />
                <h3 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-wider">Today's Motivation</h3>
                <p className="text-lg font-medium text-white leading-relaxed italic relative z-10">
                  "Success is the sum of small efforts, repeated day in and day out."
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <div className="w-8 h-[1px] bg-[#7C5CFF]"></div>
                  <span className="text-sm text-slate-400">Robert Collier</span>
                </div>
              </div>

              {/* Homework */}
              <div className="rounded-2xl bg-[#171425] border border-white/5 overflow-hidden flex flex-col h-[calc(100%-12rem)]">
                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    📋 Homework Due
                  </h3>
                  <button className="text-sm text-[#7C5CFF] hover:text-[#A389FF] font-medium transition-colors">
                    View All
                  </button>
                </div>
                <div className="p-4 flex-1 flex flex-col gap-3">
                  <TaskRow title="Math worksheet" due="Jul 25" status="pending" icon="⏳" />
                  <TaskRow title="Essay draft" due="Jul 24" status="done" icon="✅" />
                  <TaskRow title="Read chapters 4-6" due="Jul 26" status="pending" icon="⏳" />
                </div>
              </div>

            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
}

// Subcomponents

function NavItem({ icon, label, isActive = false }: { icon: React.ReactNode, label: string, isActive?: boolean }) {
  return (
    <a 
      href="#" 
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
        isActive 
          ? 'bg-[#7C5CFF]/10 text-[#7C5CFF] shadow-[inset_2px_0_0_#7C5CFF]' 
          : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
      }`}
    >
      <div className={`${isActive ? 'text-[#7C5CFF]' : 'text-slate-500 group-hover:text-slate-300'}`}>
        {icon}
      </div>
      <span className="font-medium text-sm">{label}</span>
      {isActive && (
        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#7C5CFF] shadow-[0_0_8px_#7C5CFF]"></div>
      )}
    </a>
  );
}

function StatCard({ icon, label, value, glowColor }: { icon: React.ReactNode, label: string, value: string, glowColor: string }) {
  return (
    <div className="rounded-2xl bg-[#171425] border border-white/5 p-6 relative overflow-hidden group hover:border-white/10 transition-colors">
      <div 
        className="absolute -top-6 -right-6 w-24 h-24 rounded-full filter blur-[40px] opacity-50 group-hover:opacity-70 transition-opacity"
        style={{ backgroundColor: glowColor }}
      ></div>
      <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center mb-4 relative z-10">
        {icon}
      </div>
      <p className="text-slate-400 text-sm font-medium mb-1">{label}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  );
}

function SessionRow({ subject, duration, date }: { subject: string, duration: string, date: string }) {
  return (
    <div className="flex items-center justify-between p-4 rounded-xl hover:bg-white/[0.02] transition-colors group cursor-pointer border border-transparent hover:border-white/5">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-[#100D1B] border border-white/5 flex items-center justify-center text-slate-300">
          <BookOpen size={18} />
        </div>
        <div>
          <h4 className="text-white font-medium group-hover:text-[#7C5CFF] transition-colors">{subject}</h4>
          <p className="text-xs text-slate-500">{date}</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm font-semibold text-slate-300 bg-white/[0.03] px-2.5 py-1 rounded-md border border-white/5">{duration}</span>
        <button className="text-slate-600 hover:text-white transition-colors">
          <MoreVertical size={16} />
        </button>
      </div>
    </div>
  );
}

function TaskRow({ title, due, status, icon }: { title: string, due: string, status: 'pending' | 'done', icon: string }) {
  const isDone = status === 'done';
  return (
    <div className={`p-4 rounded-xl border flex items-start gap-3 transition-colors ${
      isDone 
        ? 'bg-[#100D1B]/50 border-white/[0.02] opacity-60' 
        : 'bg-gradient-to-r from-[#1E1933]/40 to-transparent border-white/5 hover:border-[#7C5CFF]/30'
    }`}>
      <div className="mt-0.5 text-lg">{icon}</div>
      <div className="flex-1">
        <h4 className={`text-sm font-medium ${isDone ? 'text-slate-500 line-through' : 'text-white'}`}>
          {title}
        </h4>
        <p className={`text-xs mt-1 ${isDone ? 'text-slate-600' : 'text-[#A389FF]'}`}>
          Due {due}
        </p>
      </div>
      {!isDone && (
        <button className="w-6 h-6 rounded border border-white/10 flex items-center justify-center hover:bg-[#7C5CFF]/20 hover:border-[#7C5CFF]/50 transition-colors">
          <ChevronRight size={14} className="text-slate-400" />
        </button>
      )}
    </div>
  );
}
