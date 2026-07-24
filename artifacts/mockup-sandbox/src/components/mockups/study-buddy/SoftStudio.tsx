import React from 'react';
import { 
  Home, 
  Clock, 
  BookOpen, 
  Calendar, 
  ListTodo, 
  BarChart2, 
  Settings, 
  ChevronRight,
  Clock3,
  BookMarked
} from 'lucide-react';

export default function SoftStudio() {
  return (
    <div className="min-h-screen bg-[#FAFAF9] text-slate-800 font-sans flex overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white/60 backdrop-blur-xl border-r border-[#ECE8FF] flex flex-col p-6 shrink-0">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-gradient-to-tr from-[#7C5CFF] to-[#9B82FF] rounded-2xl flex items-center justify-center text-white text-xl shadow-sm shadow-[#7C5CFF]/20">
            📖
          </div>
          <h1 className="text-xl font-bold text-[#6546E8] tracking-tight">Study Buddy</h1>
        </div>

        <nav className="flex-1 space-y-2 text-[15px] font-medium text-slate-500">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-[#F6F4FF] text-[#6546E8] rounded-2xl transition-colors">
            <Home className="w-5 h-5" />
            Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-[#F6F4FF]/50 hover:text-[#6546E8] rounded-2xl transition-colors">
            <Clock className="w-5 h-5" />
            Timer
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-[#F6F4FF]/50 hover:text-[#6546E8] rounded-2xl transition-colors">
            <BookOpen className="w-5 h-5" />
            Study Sessions
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-[#F6F4FF]/50 hover:text-[#6546E8] rounded-2xl transition-colors">
            <Calendar className="w-5 h-5" />
            Calendar
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-[#F6F4FF]/50 hover:text-[#6546E8] rounded-2xl transition-colors">
            <ListTodo className="w-5 h-5" />
            Homework/To Do List
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-[#F6F4FF]/50 hover:text-[#6546E8] rounded-2xl transition-colors">
            <BarChart2 className="w-5 h-5" />
            Statistics
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-[#F6F4FF]/50 hover:text-[#6546E8] rounded-2xl transition-colors">
            <Settings className="w-5 h-5" />
            Settings
          </a>
        </nav>

        <div className="mt-auto pt-6 border-t border-[#ECE8FF]">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center text-lg shadow-inner">
              👩🏻‍🎓
            </div>
            <div className="flex-1 overflow-hidden">
              <h3 className="text-sm font-semibold text-slate-700 truncate">Nicole</h3>
              <p className="text-[11px] text-slate-400 truncate uppercase tracking-wider font-semibold">Student</p>
              <p className="text-xs text-slate-500 truncate mt-0.5">"I love studying!"</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 lg:p-10 overflow-y-auto bg-gradient-to-br from-[#F6F4FF] via-[#FAFAF9] to-[#FAFAF9]">
        <div className="max-w-5xl mx-auto space-y-8">
          
          {/* Header */}
          <header className="flex items-end justify-between pb-4 border-b border-[#ECE8FF]/50">
            <div>
              <p className="text-sm font-medium text-[#7C5CFF] mb-1">Friday, July 24, 2026</p>
              <h2 className="text-3xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
                Good Evening! <span className="text-4xl">🌙</span>
              </h2>
              <p className="text-slate-500 mt-2">Lets get some studying done!</p>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Top Row: Motivation + Goal */}
            <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Goal Card */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#ECE8FF] flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow duration-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#ECE8FF] to-transparent rounded-bl-full opacity-50 group-hover:scale-110 transition-transform duration-500"></div>
                <div className="relative">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-bold text-slate-700 flex items-center gap-2">
                      Today's Goal 🎯
                    </h3>
                  </div>
                  <p className="text-sm text-slate-500 mb-6">You're almost there! Complete 4 hours of focused study time today.</p>
                  
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between text-sm font-medium">
                      <span className="text-[#6546E8]">3h 15m</span>
                      <span className="text-slate-400">4h 00m</span>
                    </div>
                    <div className="h-3 w-full bg-[#F6F4FF] rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#7C5CFF] to-[#9B82FF] rounded-full w-[80%] transition-all duration-1000"></div>
                    </div>
                  </div>
                </div>
                
                <button className="relative w-full py-2.5 bg-[#F6F4FF] hover:bg-[#ECE8FF] text-[#6546E8] font-semibold rounded-2xl transition-colors text-sm">
                  Set New Goal
                </button>
              </div>

              {/* Motivation Card */}
              <div className="bg-gradient-to-br from-[#7C5CFF] to-[#6546E8] rounded-3xl p-6 text-white shadow-md shadow-[#7C5CFF]/20 flex flex-col justify-center relative overflow-hidden group">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700"></div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-black/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700"></div>
                
                <p className="text-sm text-white/80 font-medium mb-3 uppercase tracking-wider relative z-10">Today's Motivation</p>
                <blockquote className="text-xl font-medium leading-relaxed mb-4 relative z-10">
                  "Success is the sum of small efforts, repeated day in and day out."
                </blockquote>
                <p className="text-white/70 text-sm relative z-10">— Robert Collier</p>
              </div>
              
            </div>

            {/* Stat Cards */}
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-[#ECE8FF] flex items-center gap-4 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 bg-orange-50/80 rounded-2xl flex items-center justify-center text-xl shadow-inner border border-orange-100/50">
                🔥
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Current Streak</p>
                <p className="text-xl font-bold text-slate-800">3 Days</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 shadow-sm border border-[#ECE8FF] flex items-center gap-4 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 bg-blue-50/80 rounded-2xl flex items-center justify-center text-xl shadow-inner border border-blue-100/50">
                📚
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Total Study Time</p>
                <p className="text-xl font-bold text-slate-800">12 Hours</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 shadow-sm border border-[#ECE8FF] flex items-center gap-4 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 bg-emerald-50/80 rounded-2xl flex items-center justify-center text-xl shadow-inner border border-emerald-100/50">
                📝
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Today's Session</p>
                <p className="text-xl font-bold text-slate-800">2 Sessions</p>
              </div>
            </div>

            {/* Bottom Row: Lists */}
            <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
              
              {/* Homework */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#ECE8FF] flex flex-col">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-slate-700 flex items-center gap-2">
                    📋 Homework Due
                  </h3>
                  <button className="text-sm font-medium text-[#7C5CFF] hover:text-[#6546E8] transition-colors flex items-center">
                    View All <ChevronRight className="w-4 h-4 ml-0.5" />
                  </button>
                </div>
                
                <div className="space-y-3">
                  <div className="group flex items-center justify-between p-4 rounded-2xl bg-[#FAFAF9] hover:bg-[#F6F4FF] border border-transparent hover:border-[#ECE8FF] transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-orange-100/80 flex items-center justify-center text-orange-600 shadow-sm border border-orange-200/50">
                        ⏳
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-700 group-hover:text-[#6546E8] transition-colors">Math worksheet</p>
                        <p className="text-xs text-slate-500 mt-0.5">due Jul 25</p>
                      </div>
                    </div>
                  </div>

                  <div className="group flex items-center justify-between p-4 rounded-2xl bg-[#FAFAF9] hover:bg-[#F6F4FF] border border-transparent hover:border-[#ECE8FF] transition-all opacity-75 hover:opacity-100">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-emerald-100/80 flex items-center justify-center text-emerald-600 shadow-sm border border-emerald-200/50">
                        ✅
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-500 line-through">Essay draft</p>
                        <p className="text-xs text-slate-400 mt-0.5">due Jul 24</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="group flex items-center justify-between p-4 rounded-2xl border border-dashed border-[#ECE8FF] text-slate-400 hover:bg-[#F6F4FF] hover:text-[#6546E8] hover:border-[#6546E8]/30 transition-all cursor-pointer">
                    <div className="flex items-center gap-3 w-full justify-center text-sm font-medium">
                      + Add New Task
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Sessions */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#ECE8FF] flex flex-col">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-slate-700 flex items-center gap-2">
                    📚 Recent Study Sessions
                  </h3>
                  <button className="text-sm font-medium text-[#7C5CFF] hover:text-[#6546E8] transition-colors flex items-center">
                    View All <ChevronRight className="w-4 h-4 ml-0.5" />
                  </button>
                </div>
                
                <div className="space-y-3">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-4 p-4 rounded-2xl border border-[#ECE8FF]/50 hover:border-[#ECE8FF] hover:shadow-md hover:shadow-[#F6F4FF] transition-all group">
                      <div className="w-12 h-12 rounded-xl bg-[#F6F4FF] flex items-center justify-center text-[#7C5CFF] group-hover:scale-105 transition-transform">
                        <BookMarked className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-slate-700">Biology Review</p>
                        <p className="text-xs text-slate-500 mt-0.5">Today, 2:00 PM</p>
                      </div>
                      <div className="text-right">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F6F4FF] text-[#6546E8] text-xs font-bold border border-[#ECE8FF]">
                          <Clock3 className="w-3.5 h-3.5" />
                          45m
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 rounded-2xl border border-[#ECE8FF]/50 hover:border-[#ECE8FF] hover:shadow-md hover:shadow-[#F6F4FF] transition-all group">
                      <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500 group-hover:scale-105 transition-transform border border-blue-100/50">
                        <BookMarked className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-slate-700">Calculus Practice</p>
                        <p className="text-xs text-slate-500 mt-0.5">Yesterday, 4:30 PM</p>
                      </div>
                      <div className="text-right">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F6F4FF] text-[#6546E8] text-xs font-bold border border-[#ECE8FF]">
                          <Clock3 className="w-3.5 h-3.5" />
                          1h 30m
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
