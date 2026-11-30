import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Sparkles, Copy, Heart, Calendar, Loader2, Check } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export const SmartContentGenerator: React.FC = () => {
  const [menuInput, setMenuInput] = useState('Nasi Goreng Spesial');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showResults, setShowResults] = useState(true);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [likedIds, setLikedIds] = useState<number[]>([]);

  const handleGenerate = () => {
    setIsGenerating(true);
    setShowResults(false);
    setTimeout(() => {
      setIsGenerating(false);
      setShowResults(true);
    }, 2000);
  };

  const handleCopy = (id: number, text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  const handleLike = (id: number) => {
    setLikedIds(prev => 
      prev.includes(id) ? prev.filter(lid => lid !== id) : [...prev, id]
    );
  };

  const handleSchedule = () => {
    alert("Caption berhasil ditambahkan ke Scheduler!");
  };

  const results = [
    {
      id: 1,
      tone: "Friendly & Engaging",
      caption: "Lapar tapi bingung mau makan apa? 🤔 Nasi Goreng Spesial Kopi Senja siap nemenin makan siang kamu! Rasanya yang gurih plus topping melimpah dijamin bikin mood naik. Yuk mampir! 🍳✨",
      hashtags: "#NasiGoreng #KopiSenja #KulinerEnak #MakanSiang #Foodies",
      imageUrl: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=300&h=300"
    },
    {
      id: 2,
      tone: "Promotional (Hard Sell)",
      caption: "🔥 PROMO ALERT! Dapatkan DISKON 20% untuk Nasi Goreng Spesial setiap pembelian Es Kopi Susu Senja. Berlaku cuma hari ini lho! Jangan sampai kehabisan, pesan sekarang via GoFood/GrabFood! 🛵💨",
      hashtags: "#PromoMakan #DiskonKuliner #NasiGorengSpesial #PromoHariIni",
      imageUrl: "https://images.unsplash.com/photo-1603133872878-684f208fb74b?auto=format&fit=crop&q=80&w=300&h=300"
    },
    {
      id: 3,
      tone: "Trendy & Short",
      caption: "Definisi bahagia: Nasi Goreng Spesial + Es Teh Manis di sore hari. Who agrees? ☝️🤤 Cek link di bio buat order!",
      hashtags: "#ComfortFood #NasiGorengLovers #FoodTrend #ViralFood",
      imageUrl: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&q=80&w=300&h=300"
    }
  ];

  return (
    <Card className="p-6 bg-white min-h-[500px]">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-6 h-6 text-indigo-500" />
          <h2 className="text-2xl font-bold text-slate-800">Smart Content Generator</h2>
        </div>
        <p className="text-slate-500">Buat caption sosial media menarik dalam hitungan detik dengan AI.</p>
      </div>

      <div className="flex gap-3 mb-8">
        <Input 
          placeholder="Masukkan nama menu (cth: Kopi Gula Aren)" 
          value={menuInput}
          onChange={(e) => setMenuInput(e.target.value)}
          className="flex-1"
        />
        <Button onClick={handleGenerate} disabled={isGenerating} className="min-w-[140px]">
          {isGenerating ? <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Generating</> : <><Sparkles className="w-4 h-4 mr-2" /> Generate</>}
        </Button>
      </div>

      {showResults && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
          {results.map((item) => (
            <div key={item.id} className="group border border-slate-200 rounded-2xl p-4 hover:border-indigo-400 hover:shadow-lg transition-all duration-300 bg-white flex flex-col h-full">
              <div className="relative mb-4 overflow-hidden rounded-xl h-48 flex-shrink-0">
                 <ImageWithFallback 
                   src={item.imageUrl} 
                   alt="Food preview" 
                   className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                 />
                 <div className="absolute top-2 left-2">
                   <Badge variant="neutral" className="bg-white/90 shadow-sm backdrop-blur-md">
                     {item.tone}
                   </Badge>
                 </div>
              </div>
              
              <div className="space-y-3 flex flex-col flex-1">
                <p className="text-sm text-slate-700 leading-relaxed flex-1">
                  {item.caption}
                </p>
                <p className="text-xs text-indigo-500 font-medium">
                  {item.hashtags}
                </p>
                
                <div className="flex items-center gap-2 pt-3 border-t border-slate-100 mt-auto">
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    className={`flex-1 text-xs ${copiedId === item.id ? 'text-green-600 bg-green-50' : ''}`}
                    onClick={() => handleCopy(item.id, item.caption + ' ' + item.hashtags)}
                  >
                    {copiedId === item.id ? <><Check className="w-3 h-3 mr-1.5" /> Copied</> : <><Copy className="w-3 h-3 mr-1.5" /> Copy</>}
                  </Button>
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    className={`flex-1 text-xs ${likedIds.includes(item.id) ? 'text-pink-600 bg-pink-50' : 'text-slate-600 hover:text-pink-500'}`}
                    onClick={() => handleLike(item.id)}
                  >
                    <Heart className={`w-3 h-3 mr-1.5 ${likedIds.includes(item.id) ? 'fill-current' : ''}`} /> Like
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 text-xs border-indigo-200 text-indigo-600 hover:bg-indigo-50" onClick={handleSchedule}>
                    <Calendar className="w-3 h-3 mr-1.5" /> Schedule
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!showResults && !isGenerating && (
         <div className="flex flex-col items-center justify-center h-64 text-slate-400">
           <Sparkles className="w-12 h-12 mb-4 opacity-20" />
           <p>Mulai generate konten untuk melihat hasil magic di sini</p>
         </div>
      )}
    </Card>
  );
};