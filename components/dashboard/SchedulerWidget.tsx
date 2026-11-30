import React from 'react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Calendar, Clock, CheckCircle2, Facebook, Instagram } from 'lucide-react';

interface SchedulerWidgetProps {
  expanded?: boolean;
  onNavigate?: () => void;
}

const mockPosts = [
  { id: 1, title: 'Promo Makan Siang', date: '02 Des 2025', time: '10:00', status: 'scheduled', platform: 'Instagram' },
  { id: 2, title: 'Highlight Menu Baru', date: '03 Des 2025', time: '16:00', status: 'scheduled', platform: 'Facebook' },
  { id: 3, title: 'Testimoni Pelanggan', date: '01 Des 2025', time: '18:30', status: 'posted', platform: 'Instagram' },
  { id: 4, title: 'Giveaway Weekend', date: '30 Nov 2025', time: '09:00', status: 'posted', platform: 'Facebook' },
];

export const SchedulerWidget: React.FC<SchedulerWidgetProps> = ({ expanded = false, onNavigate }) => {
  const displayPosts = expanded ? mockPosts : mockPosts.slice(0, 3);

  return (
    <Card className="h-full flex flex-col">
      <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-white">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-indigo-500" />
          <h3 className="font-bold text-slate-800">Jadwal Konten</h3>
        </div>
        {!expanded && (
          <Button variant="ghost" size="sm" className="text-xs" onClick={onNavigate}>
            Lihat Semua
          </Button>
        )}
      </div>
      
      <div className="p-5 space-y-4 flex-1 overflow-y-auto bg-white">
        {displayPosts.map((post) => (
          <div key={post.id} className="flex items-start justify-between group">
            <div className="flex gap-3">
              <div className={`mt-1 w-2 h-2 rounded-full ${post.status === 'scheduled' ? 'bg-orange-500' : 'bg-green-500'}`} />
              <div>
                <p className="font-semibold text-slate-800 text-sm group-hover:text-indigo-600 transition-colors">
                  {post.title}
                </p>
                <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {post.date}, {post.time}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col items-end gap-1">
              <Badge variant={post.status === 'scheduled' ? 'warning' : 'success'}>
                {post.status === 'scheduled' ? 'Scheduled' : 'Posted'}
              </Badge>
              {post.platform === 'Instagram' ? 
                <Instagram className="w-3 h-3 text-pink-500" /> : 
                <Facebook className="w-3 h-3 text-blue-600" />
              }
            </div>
          </div>
        ))}
      </div>
      
      {expanded && (
        <div className="p-5 bg-slate-50 border-t border-slate-100">
           <Button fullWidth variant="outline" onClick={() => alert('Fitur tambah jadwal akan segera hadir!')}>Buat Jadwal Baru</Button>
        </div>
      )}
    </Card>
  );
};