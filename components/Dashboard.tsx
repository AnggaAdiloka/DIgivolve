import React, { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { LayoutDashboard, Sparkles, Calendar, BarChart3, Users, Target, Bell, ArrowLeft, Menu } from 'lucide-react';
import { SmartContentGenerator } from './dashboard/SmartContentGenerator';
import { SchedulerWidget } from './dashboard/SchedulerWidget';
import { AnalyticsWidget } from './dashboard/AnalyticsWidget';
import { MiniCRM } from './dashboard/MiniCRM';
import { AdRecommendation } from './dashboard/AdRecommendation';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DashboardProps {
  onNavigateToLanding: () => void;
}

type NavItem = 'dashboard' | 'smart-content' | 'scheduler' | 'analytics' | 'crm' | 'ad-manager';

export const Dashboard: React.FC<DashboardProps> = ({ onNavigateToLanding }) => {
  const [activeNav, setActiveNav] = useState<NavItem>('smart-content');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'smart-content', label: 'Smart Content', icon: Sparkles },
    { id: 'scheduler', label: 'Scheduler', icon: Calendar },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'crm', label: 'CRM', icon: Users },
    { id: 'ad-manager', label: 'Ad Manager', icon: Target },
  ];

  const handleHeaderAction = (action: string) => {
    alert(`Fitur "${action}" belum tersedia di demo ini.`);
  };

  const renderContent = () => {
    switch (activeNav) {
      case 'smart-content':
        return (
          <div className="space-y-6 animate-fade-in">
            <SmartContentGenerator />
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="h-96"><SchedulerWidget onNavigate={() => setActiveNav('scheduler')} /></div>
              <div className="h-96"><AnalyticsWidget onNavigate={() => setActiveNav('analytics')} /></div>
              <div className="h-96"><MiniCRM onNavigate={() => setActiveNav('crm')} /></div>
            </div>

            <AdRecommendation />
          </div>
        );
      
      case 'dashboard':
        return (
          <div className="space-y-6 animate-fade-in">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
               {[
                 { label: "Total Reach", value: "15.2K", change: "+12%", color: "indigo" },
                 { label: "Engagement", value: "8.7%", change: "+8.3%", color: "pink" },
                 { label: "Posts", value: "42", change: "Published", color: "cyan" },
                 { label: "Ads Active", value: "3", change: "Campaigns", color: "green" },
               ].map((stat, idx) => (
                 <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                   <p className="text-slate-500 text-xs font-medium uppercase">{stat.label}</p>
                   <div className="flex items-end justify-between mt-2">
                     <span className="text-2xl font-bold text-slate-900">{stat.value}</span>
                     <span className={`text-xs font-bold text-${stat.color}-600 bg-${stat.color}-50 px-2 py-1 rounded-lg`}>
                       {stat.change}
                     </span>
                   </div>
                 </div>
               ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <AnalyticsWidget expanded />
              <SchedulerWidget expanded />
              <AdRecommendation />
              <MiniCRM expanded />
            </div>
          </div>
        );

      case 'scheduler':
        return (
          <div className="space-y-6 animate-fade-in">
            <SchedulerWidget expanded />
            <div className="p-12 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-300">
               <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-4" />
               <h3 className="text-lg font-bold text-slate-600">Full Calendar View</h3>
               <p className="text-slate-400">Coming soon in next update</p>
            </div>
          </div>
        );

      case 'analytics':
        return (
          <div className="space-y-6 animate-fade-in">
             <AnalyticsWidget expanded />
             <div className="grid md:grid-cols-2 gap-6">
               <div className="bg-white p-6 rounded-2xl border border-slate-200 h-64 flex items-center justify-center text-slate-400">
                 Demographics Chart Placeholder
               </div>
               <div className="bg-white p-6 rounded-2xl border border-slate-200 h-64 flex items-center justify-center text-slate-400">
                 Content Performance Chart Placeholder
               </div>
             </div>
          </div>
        );

      case 'crm':
        return (
           <div className="space-y-6 animate-fade-in">
             <MiniCRM expanded />
           </div>
        );
      
      case 'ad-manager':
         return (
            <div className="space-y-6 animate-fade-in">
              <AdRecommendation />
              <div className="p-12 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                <Target className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-slate-600">Ad Campaign Manager</h3>
                <p className="text-slate-400">Manage your Facebook & Instagram ads here.</p>
              </div>
            </div>
         );

      default:
        return (
          <div className="p-8 text-center">
            <h2 className="text-2xl font-bold text-slate-800">Coming Soon</h2>
            <p className="text-slate-500 mt-2">Fitur ini sedang dalam pengembangan.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* Mobile Menu Button */}
      <button 
        className="lg:hidden fixed bottom-6 right-6 z-50 bg-indigo-600 text-white p-4 rounded-full shadow-xl"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        <Menu />
      </button>

      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-white border-r border-slate-200 z-40 transition-transform duration-300 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-6 h-full flex flex-col">
          {/* Brand */}
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 flex items-center justify-center text-white font-bold text-sm">D</div>
            <span className="text-xl font-bold text-slate-800">Digivolve</span>
          </div>

          {/* Business Card */}
          <div className="bg-gradient-to-br from-indigo-500 to-cyan-500 p-4 rounded-xl text-white mb-8 shadow-lg shadow-indigo-200">
            <div className="flex items-center gap-3 mb-3">
              <ImageWithFallback src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=100&h=100" className="w-10 h-10 rounded-full border-2 border-white/30" alt="Profile" />
              <div>
                <p className="font-bold text-sm">Kopi Senja</p>
                <p className="text-xs text-indigo-100">Owner Account</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Badge variant="success" className="bg-white/20 border-0 text-white text-[10px]">Pro Plan</Badge>
            </div>
          </div>

          {/* Nav Menu */}
          <nav className="flex-1 space-y-1">
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveNav(item.id as NavItem);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium text-sm ${
                    isActive 
                      ? 'bg-gradient-to-r from-indigo-500 to-cyan-400 text-white shadow-md' 
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <item.icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Back Button */}
          <div className="pt-6 border-t border-slate-100">
            <button 
              onClick={onNavigateToLanding}
              className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors text-sm font-medium w-full px-4 py-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Landing
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-30 px-8 py-4 flex justify-between items-center">
          <div>
             <h1 className="text-2xl font-bold text-slate-800 capitalize">
               {navItems.find(n => n.id === activeNav)?.label}
             </h1>
             <p className="text-sm text-slate-500 hidden sm:block">Welcome back, siap tingkatkan penjualan hari ini?</p>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="relative cursor-pointer" onClick={() => handleHeaderAction('Notifications')}>
               <Bell className="w-6 h-6 text-slate-400 hover:text-indigo-500 transition-colors" />
               <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full font-bold">3</span>
             </div>
             <Button size="sm" className="hidden sm:flex bg-gradient-to-r from-indigo-600 to-indigo-500" onClick={() => handleHeaderAction('Upgrade Plan')}>
               Upgrade Plan
             </Button>
          </div>
        </header>

        {/* Content Body */}
        <div className="p-4 sm:p-8 max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};