import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle2, XCircle, ArrowRight, Menu, TrendingUp, Users, DollarSign, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LandingPageProps {
  onNavigateToDashboard: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigateToDashboard }) => {
  // Fungsi untuk scroll halus dengan offset header
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDummyClick = (feature: string) => {
    alert(`Fitur "${feature}" akan segera hadir dalam versi lengkap!`);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* 1. Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 h-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex justify-between items-center h-full">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 flex items-center justify-center text-white font-bold">
                D
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-cyan-500">
                Digivolve
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a 
                href="#features" 
                onClick={(e) => scrollToSection(e, 'features')}
                className="text-slate-600 hover:text-indigo-600 font-medium transition-colors cursor-pointer"
              >
                Fitur
              </a>
              <a 
                href="#pricing" 
                onClick={(e) => scrollToSection(e, 'pricing')}
                className="text-slate-600 hover:text-indigo-600 font-medium transition-colors cursor-pointer"
              >
                Harga
              </a>
              <a 
                href="#success" 
                onClick={(e) => scrollToSection(e, 'success')}
                className="text-slate-600 hover:text-indigo-600 font-medium transition-colors cursor-pointer"
              >
                Testimoni
              </a>
            </div>

            <Button onClick={onNavigateToDashboard} size="sm">
              Masuk Dashboard
            </Button>
          </div>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section className="pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge variant="primary" className="px-4 py-1.5 text-sm">
                Digital Marketing Ecosystem untuk F&B
              </Badge>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
                Adaptasi Bukan Pilihan, Melainkan <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-cyan-400">Keharusan</span>
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
                Tingkatkan omzet bisnis kuliner Anda dengan AI-powered marketing tools yang didesain khusus untuk pemilik bisnis non-teknis.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button onClick={onNavigateToDashboard} size="lg" className="shadow-indigo-200/50 shadow-xl">
                  Check Digital Readiness
                </Button>
                {/* Tombol Demo sekarang mengarah ke bagian fitur sebagai preview */}
                <Button variant="outline" size="lg" onClick={(e) => scrollToSection(e, 'features')}>
                  Lihat Demo
                </Button>
              </div>
              <div className="flex items-center gap-6 text-sm text-slate-500">
                <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-green-500" /> No Credit Card</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-green-500" /> Free Trial 14 Hari</span>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&q=80&w=800&h=600" 
                  alt="Cafe Owner Success"
                  className="w-full h-auto object-cover"
                />
                {/* Floating Card */}
                <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur shadow-lg p-4 rounded-2xl border border-slate-100 flex items-center gap-4 max-w-xs animate-bounce-slow">
                  <div className="p-3 bg-green-100 rounded-full text-green-600">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium">Total Growth</p>
                    <p className="text-xl font-bold text-slate-900">+245% <span className="text-xs font-normal text-slate-500">dalam 3 bulan</span></p>
                  </div>
                </div>
              </div>
              {/* Decorative Blur */}
              <div className="absolute -top-10 -right-10 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl -z-10"></div>
              <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problem vs Solution - Added scroll-mt-28 for sticky header offset */}
      <section className="py-24 bg-slate-50 scroll-mt-28" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Kenapa Harus Pindah Cara?</h2>
            <p className="mt-4 text-slate-600">Perbedaan cara lama vs cara Digivolve</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Old Way */}
            <Card className="p-8 bg-red-50/50 border-red-100 hover:border-red-200">
              <div className="mb-6 pb-6 border-b border-red-100">
                <h3 className="text-xl font-bold text-red-700">Cara Lama (Manual)</h3>
                <p className="text-red-600/80 text-sm mt-1">Melelahkan & Tidak Terukur</p>
              </div>
              <ul className="space-y-4">
                {[
                  "Bingung bikin caption setiap hari",
                  "Lupa posting di jam ramai",
                  "Tidak tahu data demografi pelanggan",
                  "Boncos biaya iklan tanpa hasil",
                  "Customer database berantakan"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700">
                    <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>

            {/* Digivolve Way */}
            <Card variant="featured" className="p-8">
              <div className="mb-6 pb-6 border-b border-indigo-100">
                <h3 className="text-xl font-bold text-indigo-700">Digivolve Way (Automated)</h3>
                <p className="text-indigo-600/80 text-sm mt-1">Cerdas, Efisien & Terukur</p>
              </div>
              <ul className="space-y-4">
                {[
                  "AI Content Generator dalam 1-klik",
                  "Auto-Scheduler di jam prime time",
                  "Analytics dashboard real-time",
                  "Smart Ad Recommendations",
                  "CRM otomatis terintegrasi"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-800 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-cyan-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. Pricing Section - Added scroll-mt-28 */}
      <section className="py-24 bg-white scroll-mt-28" id="pricing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Investasi Cerdas untuk Bisnis</h2>
            <p className="mt-4 text-slate-600">Pilih paket yang sesuai dengan skala bisnis Anda</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Starter */}
            <Card className="p-8 relative">
              <h3 className="text-lg font-bold text-slate-900">Starter</h3>
              <div className="my-4">
                <span className="text-3xl font-bold text-slate-900">Rp 499k</span><span className="text-slate-500">/bln</span>
              </div>
              <p className="text-sm text-slate-500 mb-6">Cocok untuk kedai rintisan.</p>
              <Button fullWidth variant="outline" className="mb-8" onClick={onNavigateToDashboard}>Pilih Paket</Button>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> 1 Akun Social Media</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> 15 AI Content/bln</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Basic Analytics</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Email Support</li>
                <li className="flex gap-2 text-slate-400"><XCircle className="w-4 h-4" /> No CRM Features</li>
              </ul>
            </Card>

            {/* Growth */}
            <Card variant="featured" className="p-8 relative transform scale-105 z-10">
              <div className="absolute top-0 right-0 bg-gradient-to-r from-indigo-500 to-cyan-400 text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-2xl">
                BEST VALUE 🔥
              </div>
              <h3 className="text-lg font-bold text-indigo-900">Growth</h3>
              <div className="my-4">
                <span className="text-4xl font-bold text-slate-900">Rp 999k</span><span className="text-slate-500">/bln</span>
              </div>
              <p className="text-sm text-slate-600 mb-6">Untuk coffee shop yang sedang berkembang.</p>
              <Button fullWidth onClick={onNavigateToDashboard} className="mb-8">Coba Gratis 14 Hari</Button>
              <ul className="space-y-3 text-sm text-slate-700 font-medium">
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-500" /> 3 Akun Social Media</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-500" /> Unlimited AI Content</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-500" /> Advanced Analytics</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-500" /> Smart Scheduler</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-500" /> Basic CRM (Up to 500 cust)</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-500" /> Priority Support</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-500" /> Ad Recommendations</li>
              </ul>
            </Card>

            {/* Professional */}
            <Card className="p-8 relative">
              <h3 className="text-lg font-bold text-slate-900">Professional</h3>
              <div className="my-4">
                <span className="text-3xl font-bold text-slate-900">Rp 1.999k</span><span className="text-slate-500">/bln</span>
              </div>
              <p className="text-sm text-slate-500 mb-6">Full suite untuk restoran/franchise.</p>
              <Button fullWidth variant="outline" className="mb-8" onClick={() => handleDummyClick('Contact Sales')}>Hubungi Sales</Button>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Unlimited Social Media</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Unlimited AI + Video Gen</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Custom Analytics Report</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Unlimited CRM</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Dedicated Account Manager</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* 5. Success Stories - Added scroll-mt-28 */}
      <section className="py-24 bg-slate-50 scroll-mt-28" id="success">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Bukti Nyata Partner Kami</h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Story 1 */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100">
              <div className="grid grid-cols-2 h-48">
                <div className="bg-red-50 flex flex-col items-center justify-center p-4 border-r border-red-100">
                  <span className="text-red-800 font-bold mb-2">Before</span>
                  <div className="text-center">
                    <p className="text-xs text-red-600">Reach/month</p>
                    <p className="text-xl font-bold text-red-700">1.2K</p>
                  </div>
                </div>
                <div className="bg-green-50 flex flex-col items-center justify-center p-4">
                  <span className="text-green-800 font-bold mb-2">After Digivolve</span>
                  <div className="text-center">
                    <p className="text-xs text-green-600">Reach/month</p>
                    <p className="text-3xl font-bold text-green-700">15.8K</p>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-4 mb-4">
                   <ImageWithFallback 
                     src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=100&h=100" 
                     className="w-12 h-12 rounded-full object-cover"
                     alt="Owner Kopi Senja"
                   />
                   <div>
                     <h4 className="font-bold text-slate-900">Kopi Senja</h4>
                     <p className="text-xs text-slate-500">Jakarta Selatan</p>
                   </div>
                </div>
                <p className="text-slate-600 italic">"Gak nyangka engagement rate bisa naik drastis cuma gara-gara konsisten posting pake scheduler & caption dari AI Digivolve."</p>
              </div>
            </div>

            {/* Story 2 */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100">
              <div className="grid grid-cols-2 h-48">
                <div className="bg-red-50 flex flex-col items-center justify-center p-4 border-r border-red-100">
                  <span className="text-red-800 font-bold mb-2">Before</span>
                  <div className="text-center">
                    <p className="text-xs text-red-600">Ad Cost/Lead</p>
                    <p className="text-xl font-bold text-red-700">Rp 25.000</p>
                  </div>
                </div>
                <div className="bg-green-50 flex flex-col items-center justify-center p-4">
                  <span className="text-green-800 font-bold mb-2">After Digivolve</span>
                  <div className="text-center">
                    <p className="text-xs text-green-600">Ad Cost/Lead</p>
                    <p className="text-3xl font-bold text-green-700">Rp 4.500</p>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-4 mb-4">
                   <ImageWithFallback 
                     src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100" 
                     className="w-12 h-12 rounded-full object-cover"
                     alt="Owner Warung Bu Ani"
                   />
                   <div>
                     <h4 className="font-bold text-slate-900">Warung Nasi Bu Ani</h4>
                     <p className="text-xs text-slate-500">Surabaya</p>
                   </div>
                </div>
                <p className="text-slate-600 italic">"Fitur Ad Recommendation-nya ajaib. Budget iklan jadi efisien banget, target pasarnya tepat sasaran."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA Section */}
      <section className="py-24 bg-gradient-to-r from-indigo-500 to-cyan-400">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Siap Transform Bisnis F&B Anda?
          </h2>
          <p className="text-indigo-50 text-lg mb-10">
            Join 500+ bisnis F&B lainnya yang sudah beralih ke cara cerdas mengelola digital marketing.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button onClick={onNavigateToDashboard} size="lg" className="bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg border-none">
              Mulai Sekarang Gratis
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 hover:text-white" onClick={() => handleDummyClick('Konsultasi')}>
              Konsultasi Dulu
            </Button>
          </div>
        </div>
      </section>

      {/* 7. Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 flex items-center justify-center text-white font-bold">D</div>
                <span className="text-xl font-bold text-white">Digivolve</span>
              </div>
              <p className="text-sm leading-relaxed">
                Platform digital marketing all-in-one untuk membantu UMKM kuliner Indonesia go digital dengan mudah.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" onClick={(e) => scrollToSection(e, 'features')} className="hover:text-cyan-400 cursor-pointer">Features</a></li>
                <li><a href="#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="hover:text-cyan-400 cursor-pointer">Pricing</a></li>
                <li><a href="#" className="hover:text-cyan-400" onClick={(e) => {e.preventDefault(); handleDummyClick('Case Studies')}}>Case Studies</a></li>
                <li><a href="#" className="hover:text-cyan-400" onClick={(e) => {e.preventDefault(); handleDummyClick('Roadmap')}}>Roadmap</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-cyan-400" onClick={(e) => {e.preventDefault(); handleDummyClick('About Us')}}>About Us</a></li>
                <li><a href="#" className="hover:text-cyan-400" onClick={(e) => {e.preventDefault(); handleDummyClick('Careers')}}>Careers</a></li>
                <li><a href="#" className="hover:text-cyan-400" onClick={(e) => {e.preventDefault(); handleDummyClick('Blog')}}>Blog</a></li>
                <li><a href="#" className="hover:text-cyan-400" onClick={(e) => {e.preventDefault(); handleDummyClick('Contact')}}>Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-cyan-400" onClick={(e) => {e.preventDefault(); handleDummyClick('Help Center')}}>Help Center</a></li>
                <li><a href="#" className="hover:text-cyan-400" onClick={(e) => {e.preventDefault(); handleDummyClick('Terms')}}>Terms of Service</a></li>
                <li><a href="#" className="hover:text-cyan-400" onClick={(e) => {e.preventDefault(); handleDummyClick('Privacy')}}>Privacy Policy</a></li>
                <li><a href="#" className="hover:text-cyan-400" onClick={(e) => {e.preventDefault(); handleDummyClick('Community')}}>Community</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; 2024 Digivolve Indonesia. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white" onClick={(e) => e.preventDefault()}>Twitter</a>
              <a href="#" className="hover:text-white" onClick={(e) => e.preventDefault()}>Instagram</a>
              <a href="#" className="hover:text-white" onClick={(e) => e.preventDefault()}>LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};