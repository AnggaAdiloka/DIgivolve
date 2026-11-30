import React from 'react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Users, Star, ShoppingBag, ArrowUp } from 'lucide-react';

interface MiniCRMProps {
  expanded?: boolean;
  onNavigate?: () => void;
}

const customers = [
  { id: 1, name: "Budi Santoso", orders: 12, totalSpent: "Rp 1.2jt", lastOrder: "2 hari lalu", status: "VIP", avatar: "BS" },
  { id: 2, name: "Siti Aminah", orders: 8, totalSpent: "Rp 850rb", lastOrder: "5 hari lalu", status: "Loyal", avatar: "SA" },
  { id: 3, name: "Rizky Billar", orders: 3, totalSpent: "Rp 150rb", lastOrder: "1 minggu lalu", status: "Regular", avatar: "RB" },
  { id: 4, name: "Dewi Persik", orders: 15, totalSpent: "Rp 2.1jt", lastOrder: "1 hari lalu", status: "VIP", avatar: "DP" },
];

export const MiniCRM: React.FC<MiniCRMProps> = ({ expanded = false, onNavigate }) => {
  const displayCustomers = expanded ? customers : customers.slice(0, 3);

  return (
    <Card className="h-full flex flex-col bg-white">
      <div className="p-5 border-b border-slate-100 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-indigo-500" />
          <h3 className="font-bold text-slate-800">Pelanggan Setia</h3>
        </div>
        {!expanded && (
           <Button variant="ghost" size="sm" className="text-xs" onClick={onNavigate}>
             Lihat Semua
           </Button>
        )}
      </div>

      <div className="p-5 space-y-4 flex-1">
        {displayCustomers.map((cust) => (
          <div key={cust.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-cyan-100 flex items-center justify-center text-indigo-700 font-bold text-sm">
                {cust.avatar}
              </div>
              <div>
                <p className="font-semibold text-slate-800 text-sm">{cust.name}</p>
                <p className="text-xs text-slate-500">{cust.orders} Pesanan • {cust.lastOrder}</p>
              </div>
            </div>
            <div className="text-right">
              <Badge variant={cust.status === 'VIP' ? 'primary' : cust.status === 'Loyal' ? 'success' : 'neutral'}>
                {cust.status === 'VIP' && <Star className="w-3 h-3 mr-1 fill-current" />}
                {cust.status}
              </Badge>
              <p className="text-xs font-medium text-slate-600 mt-1">{cust.totalSpent}</p>
            </div>
          </div>
        ))}
      </div>

      {expanded && (
        <div className="mx-5 mb-5 p-4 bg-green-50 rounded-xl border border-green-100">
           <div className="flex items-start gap-3">
             <ArrowUp className="w-5 h-5 text-green-600 mt-0.5" />
             <div>
               <h4 className="font-bold text-green-900 text-sm">Customer Retention Insight</h4>
               <p className="text-xs text-green-700 mt-1">
                 Pelanggan VIP meningkat 15% bulan ini. Pertimbangkan memberi voucher khusus untuk mempertahankan loyalitas.
               </p>
             </div>
           </div>
        </div>
      )}
    </Card>
  );
};