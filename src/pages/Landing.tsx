import React from 'react';
import { ArrowRight, Star, MapPin, Calendar, Users, CheckCircle2, ChevronDown, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function Landing() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2038&auto=format&fit=crop" 
            alt="Bali Landscape" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-ink/40"></div>
        </div>
        
        <motion.div 
          initial="hidden" 
          animate="visible" 
          variants={fadeUp} 
          className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20"
        >
          <span className="text-sun uppercase tracking-[0.2em] text-sm font-semibold mb-6 block">The Sun-Drenched Journal</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-sand mb-8 leading-[1.1]">
            Jelajahi Bali <br/><span className="italic font-light">Tanpa Ribet</span>
          </h1>
          <p className="text-lg md:text-xl text-sand/90 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Kurasi perjalanan otentik yang menghubungkan Anda dengan jiwa Bali. Bukan sekadar liburan, tapi sebuah cerita yang pantas dikenang.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/detail" className="bg-sun text-sand px-8 py-4 rounded-full text-sm uppercase tracking-widest font-semibold hover:bg-white hover:text-ink transition-all duration-300 flex items-center gap-3 group w-full sm:w-auto justify-center">
              Lihat Paket <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href="https://wa.me/6283167987800?text=Halo%20Astrina%2C%20saya%20tertarik%20dengan%20website%20Bali%20Escape%20atau%20saya%20tertarik%20membuat%20template%20seperti%20demo3.astmay.space%2C%20bisakah%20saya%20dapat%20free%20konsultasi%3F" target="_blank" rel="noopener noreferrer" className="text-sand border border-sand/30 px-8 py-4 rounded-full text-sm uppercase tracking-widest font-medium hover:bg-sand/10 transition-colors w-full sm:w-auto text-center">
              Konsultasi Gratis
            </a>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-sand animate-bounce"
        >
          <ChevronDown size={32} strokeWidth={1.5} />
        </motion.div>
      </section>

      {/* Trust Strip */}
      <section className="bg-sand-dark py-12 border-y border-ink/5">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="max-w-7xl mx-auto px-6"
        >
          <motion.p variants={fadeUp} className="text-center text-sm uppercase tracking-widest text-ink/50 mb-8 font-medium">Dipercaya oleh ribuan pejalan dari</motion.p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale">
            <motion.span variants={fadeUp} className="text-2xl font-serif font-bold">Traveloka</motion.span>
            <motion.span variants={fadeUp} className="text-2xl font-serif font-bold">Agoda</motion.span>
            <motion.span variants={fadeUp} className="text-2xl font-serif font-bold">Booking.com</motion.span>
            <motion.span variants={fadeUp} className="text-2xl font-serif font-bold">TripAdvisor</motion.span>
          </div>
        </motion.div>
      </section>

      {/* Tour Packages Section */}
      <section id="paket" className="py-32 px-6 bg-sand scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8"
          >
            <div className="max-w-2xl">
              <span className="text-sun uppercase tracking-widest text-sm font-semibold mb-4 block">Kurasi Perjalanan</span>
              <h2 className="text-4xl md:text-5xl font-serif text-ink leading-tight">
                Cerita yang Menunggu <br/><span className="italic text-ocean">Untuk Ditulis</span>
              </h2>
            </div>
            <Link to="/detail" className="text-ink border-b border-ink pb-1 uppercase tracking-widest text-sm font-medium hover:text-sun hover:border-sun transition-colors flex items-center gap-2">
              Lihat Semua <ArrowRight size={16} />
            </Link>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            {/* Package Card 1 */}
            <motion.div variants={fadeUp} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2070&auto=format&fit=crop" 
                  alt="Bali Romantic Escape" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-sand text-ink px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase shadow-lg">
                  Best Seller
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-ink/80 to-transparent text-sand">
                  <div className="flex items-center gap-4 text-sm mb-2">
                    <span className="flex items-center gap-1"><Calendar size={14} /> 4H 3M</span>
                    <span className="flex items-center gap-1"><Users size={14} /> 2 Orang</span>
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-serif text-ink mb-2 group-hover:text-ocean transition-colors">Bali Romantic Escape</h3>
              <p className="text-ink/60 mb-4 line-clamp-2">Bulan madu sempurna dengan private villa, romantic dinner di pantai Jimbaran, dan spa berdua.</p>
              <div className="flex justify-between items-center border-t border-ink/10 pt-4">
                <div>
                  <span className="text-xs text-ink/50 uppercase tracking-widest block mb-1">Mulai dari</span>
                  <span className="text-xl font-serif font-semibold text-ocean">Rp 4.500.000</span>
                </div>
                <Link to="/detail" className="w-10 h-10 rounded-full border border-ink/20 flex items-center justify-center group-hover:bg-ocean group-hover:text-sand group-hover:border-ocean transition-colors">
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>

            {/* Package Card 2 */}
            <motion.div variants={fadeUp} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?q=80&w=1980&auto=format&fit=crop" 
                  alt="Ubud Cultural Immersion" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-ink/80 to-transparent text-sand">
                  <div className="flex items-center gap-4 text-sm mb-2">
                    <span className="flex items-center gap-1"><Calendar size={14} /> 3H 2M</span>
                    <span className="flex items-center gap-1"><Users size={14} /> 2-4 Orang</span>
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-serif text-ink mb-2 group-hover:text-ocean transition-colors">Ubud Cultural Immersion</h3>
              <p className="text-ink/60 mb-4 line-clamp-2">Menyelami ketenangan Ubud, kelas memasak tradisional, dan yoga di tengah sawah terasering.</p>
              <div className="flex justify-between items-center border-t border-ink/10 pt-4">
                <div>
                  <span className="text-xs text-ink/50 uppercase tracking-widest block mb-1">Mulai dari</span>
                  <span className="text-xl font-serif font-semibold text-ocean">Rp 3.200.000</span>
                </div>
                <Link to="/detail" className="w-10 h-10 rounded-full border border-ink/20 flex items-center justify-center group-hover:bg-ocean group-hover:text-sand group-hover:border-ocean transition-colors">
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>

            {/* Package Card 3 */}
            <motion.div variants={fadeUp} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?q=80&w=1935&auto=format&fit=crop" 
                  alt="Nusa Penida Adventure" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-ink/80 to-transparent text-sand">
                  <div className="flex items-center gap-4 text-sm mb-2">
                    <span className="flex items-center gap-1"><Calendar size={14} /> 2H 1M</span>
                    <span className="flex items-center gap-1"><Users size={14} /> 2-6 Orang</span>
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-serif text-ink mb-2 group-hover:text-ocean transition-colors">Nusa Penida Adventure</h3>
              <p className="text-ink/60 mb-4 line-clamp-2">Eksplorasi tebing ikonik Kelingking Beach, snorkeling bersama Manta Ray, dan sunset magis.</p>
              <div className="flex justify-between items-center border-t border-ink/10 pt-4">
                <div>
                  <span className="text-xs text-ink/50 uppercase tracking-widest block mb-1">Mulai dari</span>
                  <span className="text-xl font-serif font-semibold text-ocean">Rp 2.800.000</span>
                </div>
                <Link to="/detail" className="w-10 h-10 rounded-full border border-ink/20 flex items-center justify-center group-hover:bg-ocean group-hover:text-sand group-hover:border-ocean transition-colors">
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Destination Gallery */}
      <section id="destinasi" className="py-20 bg-ink text-sand overflow-hidden scroll-mt-20">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="max-w-7xl mx-auto px-6 mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Fragmen <span className="italic text-sun">Keindahan</span></h2>
          <p className="text-sand/70 max-w-2xl mx-auto">Setiap sudut Bali menyimpan cerita. Temukan lanskap yang akan menjadi latar belakang kenangan Anda berikutnya.</p>
        </motion.div>
        
        {/* Marquee Gallery */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="flex gap-6 overflow-hidden relative w-full pb-10"
        >
          <div className="flex gap-6 animate-[marquee_30s_linear_infinite] min-w-max hover:[animation-play-state:paused]">
            {/* Gallery Items */}
            {[
              "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1559628233-eb1b1a45564b?q=80&w=1935&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2038&auto=format&fit=crop"
            ].map((src, i) => (
              <div key={i} className="w-72 md:w-96 aspect-[3/4] rounded-2xl overflow-hidden relative group shrink-0">
                <img src={src} alt="Bali Gallery" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-ink/20 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {[
              "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1559628233-eb1b1a45564b?q=80&w=1935&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2038&auto=format&fit=crop"
            ].map((src, i) => (
              <div key={`dup-${i}`} className="w-72 md:w-96 aspect-[3/4] rounded-2xl overflow-hidden relative group shrink-0">
                <img src={src} alt="Bali Gallery" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-ink/20 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Testimonials */}
      <section id="cerita" className="py-32 px-6 bg-sand-dark scroll-mt-20">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="max-w-4xl mx-auto text-center"
        >
          <Quote size={48} className="text-sun mx-auto mb-10 opacity-50" />
          <h2 className="text-3xl md:text-5xl font-serif text-ink leading-relaxed mb-12">
            "Pengalaman yang benar-benar mengubah cara kami melihat Bali. Bukan sekadar turis, kami merasa seperti <span className="italic text-ocean">tamu yang dihormati</span>. Detail perjalanannya luar biasa."
          </h2>
          <div className="flex items-center justify-center gap-4">
            <img 
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop" 
              alt="Sarah & David" 
              className="w-16 h-16 rounded-full object-cover border-2 border-sand"
              referrerPolicy="no-referrer"
            />
            <div className="text-left">
              <p className="font-serif font-bold text-ink text-lg">Sarah & David</p>
              <p className="text-sm text-ink/60 uppercase tracking-widest">Jakarta, Indonesia</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CTA Banner */}
      <section className="py-32 px-6 bg-ocean text-sand relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2038&auto=format&fit=crop" 
            alt="Texture" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <h2 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">
            Siap Menulis <br/><span className="italic text-sun">Cerita Anda?</span>
          </h2>
          <p className="text-xl text-sand/80 mb-12 font-light max-w-2xl mx-auto">Biarkan kami mengurus detailnya, sementara Anda menikmati setiap momen magis di Pulau Dewata.</p>
          <a href="https://wa.me/6283167987800?text=Halo%20Astrina%2C%20saya%20tertarik%20dengan%20website%20Bali%20Escape%20atau%20saya%20tertarik%20membuat%20template%20seperti%20demo3.astmay.space%2C%20bisakah%20saya%20dapat%20free%20konsultasi%3F" target="_blank" rel="noopener noreferrer" className="bg-sun text-sand px-10 py-5 rounded-full text-sm uppercase tracking-widest font-bold hover:bg-white hover:text-ocean transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 inline-block">
            Mulai Rencanakan
          </a>
        </motion.div>
      </section>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </main>
  );
}
