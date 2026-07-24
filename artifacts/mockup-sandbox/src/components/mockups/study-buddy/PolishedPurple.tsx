import React from 'react';
import { 
  LayoutDashboard, 
  Timer, 
  BookOpen, 
  Calendar, 
  CheckSquare, 
  BarChart3, 
  Settings,
  Flame,
  Clock,
  PenTool,
  ArrowRight,
  MoreVertical,
  Play
} from 'lucide-react';

export default function PolishedPurple() {
  return (
    <div className="min-h-screen bg-[#F6F4FF] flex font-sans text-gray-900 selection:bg-[#ECE8FF] selection:text-[#7C5CFF]">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-[#ECE8FF] flex flex-col justify-between fixed h-full z-10">
        <div>
          {/* Brand */}
          <div className="h-24 flex items-center px-8 border-b border-[#ECE8FF]/50">
            <h1 className="text-2xl font-bold tracking-tight text-[#7C5CFF] flex items-center gap-2">
              Study Buddy! <span className="text-[1.1em] leading-none">📖</span>
            </h1>
          </div>

          {/* Navigation */}
          <nav className="p-4 space-y-1.5 mt-4">
            <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
            <NavItem icon={<Timer size={20} />} label="Timer" />
            <NavItem icon={<BookOpen size={20} />} label="Study Sessions" />
            <NavItem icon={<Calendar size={20} />} label="Calendar" />
            <NavItem icon={<CheckSquare size={20} />} label="Homework/To Do List" />
            <NavItem icon={<BarChart3 size={20} />} label="Statistics" />
          </nav>
        </div>

        <div>
          <div className="p-4">
            <NavItem icon={<Settings size={20} />} label="Settings" />
          </div>
          {/* Profile */}
          <div className="p-6 border-t border-[#ECE8FF]/50 bg-gray-50/50 m-4 rounded-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#7C5CFF] text-white flex items-center justify-center font-bold text-lg shadow-sm">
                N
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate text-gray-900">Nicole</p>
                <p className="text-xs text-gray-500 truncate">Student</p>
              </div>
            </div>
            <p className="text-xs italic text-gray-500 mt-3 pl-1 relative before:content-[''] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-0.5 before:bg-[#ECE8FF] before:rounded-full">
              "I love studying!"
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-72 p-10 lg:p-12 max-w-7xl">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 flex items-center gap-2 mb-1">
              Good Evening! <span className="text-[1.1em] leading-none">🌙</span>
            </h2>
            <p className="text-gray-500 font-medium">Let's get some studying done!</p>
          </div>
          <div className="px-5 py-2.5 bg-white rounded-full border border-[#ECE8FF] shadow-sm text-sm font-medium text-[#7C5CFF]">
            Friday, July 24, 2026
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Goal Hero Card */}
          <Card className="md:col-span-8 bg-white overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#F6F4FF] rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none transition-transform group-hover:scale-110 duration-700 ease-out"></div>
            <div className="relative z-10 flex flex-col h-full justify-between gap-8">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-2">
                    Today's Goal <span className="text-[1.1em] leading-none">🎯</span>
                  </h3>
                  <p className="text-gray-500">Complete all daily assignments and read 2 chapters.</p>
                </div>
                <button className="px-5 py-2.5 bg-[#7C5CFF] hover:bg-[#6546E8] text-white text-sm font-semibold rounded-xl shadow-sm hover:shadow transition-all duration-200 active:scale-95">
                  Set New Goal
                </button>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2 font-medium">
                  <span className="text-[#7C5CFF]">65% Completed</span>
                  <span className="text-gray-400">4 / 6 Tasks</span>
                </div>
                <div className="h-3 w-full bg-[#ECE8FF] rounded-full overflow-hidden">
                  <div className="h-full bg-[#7C5CFF] rounded-full w-[65%] relative overflow-hidden">
                    <div className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_2s_infinite] -translate-x-full" style={{ backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Motivation Card */}
          <Card className="md:col-span-4 bg-gradient-to-br from-[#7C5CFF] to-[#6546E8] text-white flex flex-col justify-center text-center p-8 relative overflow-hidden group">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="relative z-10">
              <p className="text-sm font-semibold text-[#ECE8FF] uppercase tracking-wider mb-4">Today's Motivation</p>
              <blockquote className="text-xl font-medium leading-snug">
                "Success is the sum of small efforts, repeated day in and day out."
              </blockquote>
              <div className="mt-6 w-10 h-1 bg-white/20 rounded-full mx-auto group-hover:w-16 transition-all duration-300"></div>
            </div>
          </Card>

          {/* Stat Cards */}
          <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard 
              icon={<Flame size={24} className="text-orange-500" />} 
              title="Current Streak 🔥" 
              value="3 Days" 
              trend="+1 from last week"
              bg="bg-orange-50"
            />
            <StatCard 
              icon={<Clock size={24} className="text-[#7C5CFF]" />} 
              title="Total Study Time 📚" 
              value="12 Hours" 
              trend="This week"
              bg="bg-[#F6F4FF]"
            />
            <StatCard 
              icon={<PenTool size={24} className="text-emerald-500" />} 
              title="Today's Session 📝" 
              value="2 Sessions" 
              trend="3 hours remaining"
              bg="bg-emerald-50"
            />
          </div>

          {/* Homework Due */}
          <Card className="md:col-span-6 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <span className="text-[1.2em] leading-none">📋</span> Homework Due
              </h3>
              <button className="text-sm font-semibold text-[#7C5CFF] hover:text-[#6546E8] flex items-center gap-1 transition-colors">
                View All <ArrowRight size={16} />
              </button>
            </div>
            <div className="space-y-3 flex-1">
              <TaskRow 
                icon="⏳" 
                title="Math worksheet" 
                subtitle="Due Jul 25" 
                status="pending"
              />
              <TaskRow 
                icon="✅" 
                title="Essay draft" 
                subtitle="Due Jul 24" 
                status="completed"
              />
              <TaskRow 
                icon="⏳" 
                title="Physics Lab Report" 
                subtitle="Due Jul 26" 
                status="pending"
              />
            </div>
          </Card>

          {/* Recent Sessions */}
          <Card className="md:col-span-6 flex flex-col">
             <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <span className="text-[1.2em] leading-none">📚</span> Recent Study Sessions
              </h3>
              <button className="text-sm font-semibold text-[#7C5CFF] hover:text-[#6546E8] flex items-center gap-1 transition-colors">
                View All <ArrowRight size={16} />
              </button>
            </div>
            <div className="space-y-3 flex-1">
              <SessionRow 
                subject="Biology 101" 
                duration="45 mins" 
                date="Today, 2:00 PM" 
                tag="Flashcards"
              />
              <SessionRow 
                subject="World History" 
                duration="1h 20m" 
                date="Yesterday" 
                tag="Reading"
              />
              <SessionRow 
                subject="Calculus" 
                duration="50 mins" 
                date="Jul 22" 
                tag="Practice"
              />
            </div>
          </Card>

        </div>
      </main>
    </div>
  );
}

// --- Subcomponents ---

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <a 
      href="#" 
      className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
        active 
          ? 'bg-[#7C5CFF] text-white shadow-md shadow-[#7C5CFF]/20' 
          : 'text-gray-600 hover:bg-[#F6F4FF] hover:text-[#7C5CFF]'
      }`}
    >
      <div className={`${active ? 'text-white' : 'text-gray-400 group-hover:text-[#7C5CFF]'}`}>
        {icon}
      </div>
      {label}
    </a>
  );
}

function Card({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={`bg-white rounded-[20px] p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 ${className}`}>
      {children}
    </div>
  );
}

function StatCard({ icon, title, value, trend, bg }: { icon: React.ReactNode, title: string, value: string, trend: string, bg: string }) {
  return (
    <Card className="flex flex-col justify-center">
      <div className="flex items-center gap-4 mb-4">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${bg}`}>
          {icon}
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500 mb-0.5">{title}</p>
          <h4 className="text-2xl font-bold text-gray-900">{value}</h4>
        </div>
      </div>
      <div className="text-xs font-medium text-gray-400 bg-gray-50 px-3 py-1.5 rounded-lg w-fit">
        {trend}
      </div>
    </Card>
  );
}

function TaskRow({ icon, title, subtitle, status }: { icon: string, title: string, subtitle: string, status: 'pending' | 'completed' }) {
  return (
    <div className={`flex items-center justify-between p-4 rounded-xl border transition-colors ${
      status === 'completed' 
        ? 'bg-gray-50 border-gray-100 opacity-75' 
        : 'bg-white border-gray-100 hover:border-[#ECE8FF] hover:bg-[#F6F4FF]'
    }`}>
      <div className="flex items-center gap-4">
        <div className="text-2xl">{icon}</div>
        <div>
          <p className={`font-semibold ${status === 'completed' ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
            {title}
          </p>
          <p className="text-xs text-gray-500">{subtitle}</p>
        </div>
      </div>
      <button className="text-gray-400 hover:text-[#7C5CFF] p-2 rounded-lg hover:bg-white transition-colors">
        <MoreVertical size={16} />
      </button>
    </div>
  );
}

function SessionRow({ subject, duration, date, tag }: { subject: string, duration: string, date: string, tag: string }) {
  return (
    <div className="flex items-center justify-between p-4 rounded-xl border border-gray-100 bg-white hover:border-[#ECE8FF] hover:bg-[#F6F4FF] transition-colors group">
      <div className="flex items-center gap-4">
        <button className="w-10 h-10 rounded-full bg-[#F6F4FF] text-[#7C5CFF] flex items-center justify-center group-hover:bg-[#7C5CFF] group-hover:text-white transition-colors">
          <Play size={16} className="ml-0.5" fill="currentColor" />
        </button>
        <div>
          <p className="font-semibold text-gray-900 flex items-center gap-2">
            {subject}
            <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-500 text-[10px] uppercase tracking-wider font-bold">
              {tag}
            </span>
          </p>
          <p className="text-xs text-gray-500 flex items-center gap-1.5 mt-0.5">
            <Clock size={12} /> {duration} <span className="w-1 h-1 rounded-full bg-gray-300 mx-1"></span> {date}
          </p>
        </div>
      </div>
    </div>
  );
}
