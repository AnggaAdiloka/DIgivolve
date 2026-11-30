import React from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Eye, Heart, MessageCircle, Share2, TrendingUp, ArrowUpRight } from 'lucide-react';

interface AnalyticsWidgetProps {
  expanded?: boolean;
  onNavigate?: () => void;
}

export const AnalyticsWidget: React.FC<AnalyticsWidgetProps> = ({ expanded = false, onNavigate }) => {
  const metrics = [
    { id: 1, label: "Total Reach", value: "15.2K", change: "+12%", trend: "up", icon: Eye, color: "text-indigo-500", bg: "bg-indigo-50" },
    { id: 2, label: "Engagement Rate", value: "8.7%", change: "+8.3%", trend: "up", icon: Heart, color: "text-pink-500", bg: "bg-pink-50" },
    { id: 3, label: "Comments", value: "342", change: "+15%", trend: "up", icon: MessageCircle, color: "text-cyan-500", bg: "bg-cyan-50" },
    { id: 4, label: "Shares", value: "128", change: "+22%", trend: "up", icon: Share2, color: "text-green-500", bg: "bg-green-50" },
  ];

  const displayMetrics = expanded ? metrics : metrics.slice(0, 2);

  return (
    <Card className="h-full flex flex-col bg-white">
      <div className="p-5 border-b border-slate-100 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-indigo-500" />
          <h3 className="font-bold text-slate-800">Performa Minggu Ini</h3>
        </div>
        {!expanded && (
           <Button variant="ghost" size="sm" className="text-xs" onClick={onNavigate}>
             Lihat Detail
           </Button>
        )}
      </div>

      <div className={`p-5 grid gap-4 ${expanded ? 'grid-cols-2' : 'grid-cols-1'}`}>
        {displayMetrics.map((metric) => (
          <div key={metric.id} className="flex items-center p-3 rounded-xl border border-slate-100 hover:border-indigo-100 hover:bg-slate-50 transition-colors">
            <div className={`p-3 rounded-lg mr-4 ${metric.bg}`}>
              <metric.icon className={`w-5 h-5 ${metric.color}`} />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">{metric.label}</p>
              <div className="flex items-end gap-2">
                <span className="text-lg font-bold text-slate-800">{metric.value}</span>
                <span className="text-xs font-semibold text-green-600 flex items-center mb-1">
                  <ArrowUpRight className="w-3 h-3 mr-0.5" /> {metric.change}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {expanded && (
        <div className="mx-5 mb-5 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
          <div className="flex items-start gap-3">
            <TrendingUp className="w-5 h-5 text-indigo-600 mt-0.5" />
            <div>
              <h4 className="font-bold text-indigo-900 text-sm">Performance Insight</h4>
              <p className="text-xs text-indigo-700 mt-1 leading-relaxed">
                Konten video reels Anda mendapatkan 2x lebih banyak interaksi dibanding foto biasa. Disarankan posting reels jam 18:00 WIB.
              </p>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};