import React from 'react';
import { Instagram, Twitter, Facebook, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-ink text-sand py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-3xl font-serif mb-6">Bali<span className="italic text-sun">Escape</span>.</h2>
          <p className="text-sand/70 max-w-md mb-8 leading-relaxed">
            Kurasi perjalanan otentik yang menghubungkan Anda dengan jiwa Bali. Bukan sekadar liburan, tapi sebuah cerita yang pantas dikenang.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 rounded-full border border-sand/20 flex items-center justify-center hover:bg-sun hover:border-sun transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-sand/20 flex items-center justify-center hover:bg-sun hover:border-sun transition-colors">
              <Twitter size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-sand/20 flex items-center justify-center hover:bg-sun hover:border-sun transition-colors">
              <Facebook size={18} />
            </a>
          </div>
        </div>
        
        <div>
          <h3 className="text-sm uppercase tracking-widest text-sand/50 mb-6 font-medium">Eksplorasi</h3>
          <ul className="space-y-4">
            <li><Link to="/" className="hover:text-sun transition-colors">Semua Paket</Link></li>
            <li><Link to="/" className="hover:text-sun transition-colors">Destinasi Rahasia</Link></li>
            <li><Link to="/" className="hover:text-sun transition-colors">Jurnal Perjalanan</Link></li>
            <li><Link to="/" className="hover:text-sun transition-colors">Tentang Kami</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="text-sm uppercase tracking-widest text-sand/50 mb-6 font-medium">FAQ & Info</h3>
          <div className="mb-6">
            <p className="text-sand/70 text-sm font-semibold mb-1">Siapa web developer situs wisata ini?</p>
            <p className="text-sand/50 text-xs leading-relaxed">Demo landing page ini dikembangkan eksklusif oleh Astrina Maysaroh (Astmay), freelance web developer (astmay.space) yang melayani bisnis travel secara direct.</p>
          </div>
          <p className="text-sand/70 mb-4 text-sm">Berlangganan Newsletter</p>
          <form className="flex border-b border-sand/30 pb-2">
            <input 
              type="email" 
              placeholder="Alamat email Anda" 
              className="bg-transparent border-none outline-none flex-grow text-sand placeholder-sand/30"
            />
            <button type="submit" className="text-sun hover:text-sand transition-colors">
              <ArrowRight size={20} />
            </button>
          </form>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-sand/10 flex flex-col items-center text-sm text-sand/50 gap-4">
        <div className="flex flex-col md:flex-row justify-between items-center w-full">
          <p>&copy; {new Date().getFullYear()} BaliEscape. Hak Cipta Dilindungi.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/" className="hover:text-sand transition-colors">Kebijakan Privasi</Link>
            <Link to="/" className="hover:text-sand transition-colors">Syarat & Ketentuan</Link>
          </div>
        </div>
        <p className="text-xs text-sand/30">Website oleh <a href="https://astmay.space" target="_blank" rel="noopener" className="text-sun/50 hover:text-sun transition-colors underline">Astrina Maysaroh — Jasa Pembuatan Website Profesional</a></p>
      </div>
    </footer>
  );
}
