import React from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Target, Sparkles, TrendingUp, Users, Wallet } from 'lucide-react';

export const AdRecommendation: React.FC = () => {
  return (
    <Card variant="featured" className="relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Target className="w-32 h-32 text-indigo-500" />
      </div>
      
      <div className="p-6 relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-600" />
            <span className="text-sm font-bold text-indigo-700 uppercase tracking-wider">Smart Recommendation</span>
          </div>
          <Badge variant="primary" className="bg-white/80 backdrop-blur-sm shadow-sm">
            87% Match Accuracy
          </Badge>
        </div>

        <h3 className="text-xl font-bold text-slate-900 mb-2">
          Trending: "Nasi Goreng Spesial"
        </h3>
        <p className="text-slate-600 text-sm mb-6 max-w-lg">
          Menu ini sedang banyak dicari di area Anda (5km radius). Iklankan sekarang untuk meningkatkan pesanan akhir pekan.
        </p>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white/60 p-3 rounded-xl border border-indigo-100 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
              <Users className="w-3 h-3" /> Potential Reach
            </div>
            <p className="font-bold text-indigo-600 text-lg">+1.2K Orang</p>
          </div>
          <div className="bg-white/60 p-3 rounded-xl border border-indigo-100 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
              <Target className="w-3 h-3" /> Target Audience
            </div>
            <p className="font-bold text-slate-800 text-lg">18-35 Thn</p>
          </div>
          <div className="bg-white/60 p-3 rounded-xl border border-indigo-100 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
              <Wallet className="w-3 h-3" /> Est. Budget
            </div>
            <p className="font-bold text-slate-800 text-lg">Rp 50rb</p>
          </div>
        </div>

        <div className="flex gap-3">
          <Button size="sm" onClick={() => alert('Fitur Boost Post akan membuka modal pembayaran.')}>Boost This Post</Button>
          <Button size="sm" variant="secondary" onClick={() => alert('Detail analytics akan muncul di sini.')}>View Details</Button>
        </div>
      </div>
    </Card>
  );
};