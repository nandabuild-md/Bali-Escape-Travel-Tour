import React, { useState } from 'react';
import { ArrowLeft, Calendar, Users, MapPin, CheckCircle2, Star, Clock, Coffee, Camera, Heart, ChevronDown, ChevronUp } from 'lucide-react';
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
    transition: { staggerChildren: 0.15 }
  }
};

export default function Detail() {
  const [activeDay, setActiveDay] = useState<number | null>(1);

  const toggleDay = (day: number) => {
    setActiveDay(activeDay === day ? null : day);
  };

  return (
    <main className="min-h-screen bg-sand pb-32 md:pb-0">
      {/* Hero Detail */}
      <section className="relative h-[70vh] md:h-[80vh] flex items-end pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2070&auto=format&fit=crop" 
            alt="Bali Romantic Escape" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent"></div>
        </div>
        
        <motion.div 
          initial="hidden" 
          animate="visible" 
          variants={fadeUp}
          className="relative z-10 px-6 max-w-7xl mx-auto w-full"
        >
          <Link to="/#paket" className="inline-flex items-center gap-2 text-sand/70 hover:text-sun transition-colors mb-8 text-sm uppercase tracking-widest font-medium">
            <ArrowLeft size={16} /> Kembali ke Paket
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <span className="bg-sun text-sand px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6 inline-block shadow-lg">
                Best Seller
              </span>
              <h1 className="text-5xl md:text-7xl font-serif text-sand mb-6 leading-[1.1]">
                Bali Romantic <span className="italic text-sun">Escape</span>
              </h1>
              <div className="flex flex-wrap items-center gap-6 text-sand/80 text-sm font-medium">
                <span className="flex items-center gap-2"><Calendar size={18} className="text-sun" /> 4 Hari 3 Malam</span>
                <span className="flex items-center gap-2"><Users size={18} className="text-sun" /> 2 Orang (Private)</span>
                <span className="flex items-center gap-2"><MapPin size={18} className="text-sun" /> Seminyak & Ubud</span>
                <span className="flex items-center gap-2 text-sun"><Star size={18} className="fill-current" /> 4.9/5 (120+ Ulasan)</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* Left Column: Content */}
          <div className="lg:col-span-2 space-y-20">
            
            {/* Overview */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
            >
              <h2 className="text-3xl font-serif text-ink mb-6 flex items-center gap-3">
                <Heart className="text-sun" /> Sekilas Tentang Perjalanan Ini
              </h2>
              <p className="text-lg text-ink/70 leading-relaxed mb-6 font-light">
                Dirancang khusus untuk pasangan yang mencari keintiman dan kemewahan. Perjalanan ini menggabungkan gemerlap Seminyak dengan ketenangan magis Ubud. Dari makan malam romantis di tepi pantai hingga spa berdua di tengah rimbunnya hutan tropis, setiap momen dikurasi untuk merayakan cinta Anda.
              </p>
              <p className="text-lg text-ink/70 leading-relaxed font-light">
                Anda akan menginap di private pool villa yang menjamin privasi absolut, ditemani pemandu lokal berpengalaman yang tahu persis kapan harus hadir dan kapan memberi Anda ruang berdua.
              </p>
            </motion.div>

            {/* Highlights */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="bg-sand-dark p-10 rounded-3xl border border-ink/5"
            >
              <motion.h3 variants={fadeUp} className="text-xl font-serif text-ink mb-8">Momen Tak Terlupakan</motion.h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  "Menginap di Private Pool Villa Bintang 5",
                  "Romantic Candlelight Dinner di Jimbaran",
                  "Balinese Couple Spa Treatment (120 Menit)",
                  "Sesi Foto Profesional di Tegalalang",
                  "Floating Breakfast Eksklusif",
                  "Akses VIP ke Beach Club Ternama"
                ].map((highlight, i) => (
                  <motion.div variants={fadeUp} key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-sun shrink-0 mt-0.5" />
                    <span className="text-ink/80 font-medium">{highlight}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Itinerary */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
            >
              <h2 className="text-3xl font-serif text-ink mb-10 flex items-center gap-3">
                <MapPin className="text-ocean" /> Rencana Perjalanan
              </h2>
              
              <div className="space-y-6">
                {/* Day 1 */}
                <div className="border border-ink/10 rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
                  <button 
                    onClick={() => toggleDay(1)}
                    className="w-full px-8 py-6 flex items-center justify-between bg-sand-dark/50 hover:bg-sand-dark transition-colors"
                  >
                    <div className="flex items-center gap-6">
                      <span className="text-4xl font-serif text-sun/30 font-bold">01</span>
                      <div className="text-left">
                        <h4 className="text-xl font-serif text-ink font-semibold">Tiba di Pulau Dewata</h4>
                        <p className="text-sm text-ink/50 uppercase tracking-widest mt-1">Bandara - Seminyak</p>
                      </div>
                    </div>
                    {activeDay === 1 ? <ChevronUp className="text-ink/50" /> : <ChevronDown className="text-ink/50" />}
                  </button>
                  
                  <div className={`px-8 pb-8 pt-4 border-t border-ink/5 transition-all duration-300 ${activeDay === 1 ? 'block' : 'hidden'}`}>
                    <p className="text-ink/70 mb-8 leading-relaxed">Penjemputan eksklusif di bandara dengan kalungan bunga. Perjalanan santai menuju villa di Seminyak untuk check-in dan beristirahat sebelum memulai malam pertama yang romantis.</p>
                    
                    <div className="space-y-6 relative before:absolute before:inset-y-0 before:left-[11px] before:w-px before:bg-ink/10">
                      <div className="flex gap-6 relative">
                        <div className="w-6 h-6 rounded-full bg-sand border-2 border-sun flex items-center justify-center shrink-0 z-10 mt-1">
                          <div className="w-2 h-2 rounded-full bg-sun"></div>
                        </div>
                        <div>
                          <span className="text-sm font-bold text-ink/50 uppercase tracking-widest block mb-1">14:00 WITA</span>
                          <h5 className="text-lg font-serif text-ink font-semibold mb-2">Penjemputan VIP</h5>
                          <p className="text-ink/70 text-sm">Sopir pribadi menyambut Anda di area kedatangan Ngurah Rai.</p>
                        </div>
                      </div>
                      
                      <div className="flex gap-6 relative">
                        <div className="w-6 h-6 rounded-full bg-sand border-2 border-ocean flex items-center justify-center shrink-0 z-10 mt-1">
                          <div className="w-2 h-2 rounded-full bg-ocean"></div>
                        </div>
                        <div>
                          <span className="text-sm font-bold text-ink/50 uppercase tracking-widest block mb-1">15:30 WITA</span>
                          <h5 className="text-lg font-serif text-ink font-semibold mb-2">Check-in Private Villa</h5>
                          <p className="text-ink/70 text-sm">Disambut dengan welcome drink dan pijat kaki ringan. Waktu bebas untuk menikmati fasilitas villa.</p>
                        </div>
                      </div>
                      
                      <div className="flex gap-6 relative">
                        <div className="w-6 h-6 rounded-full bg-sand border-2 border-sun flex items-center justify-center shrink-0 z-10 mt-1">
                          <div className="w-2 h-2 rounded-full bg-sun"></div>
                        </div>
                        <div>
                          <span className="text-sm font-bold text-ink/50 uppercase tracking-widest block mb-1">18:30 WITA</span>
                          <h5 className="text-lg font-serif text-ink font-semibold mb-2">Seafood Dinner Jimbaran</h5>
                          <p className="text-ink/70 text-sm">Makan malam romantis dengan set menu seafood segar di tepi pantai Jimbaran, ditemani deburan ombak dan lilin.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Day 2 */}
                <div className="border border-ink/10 rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
                  <button 
                    onClick={() => toggleDay(2)}
                    className="w-full px-8 py-6 flex items-center justify-between bg-sand-dark/50 hover:bg-sand-dark transition-colors"
                  >
                    <div className="flex items-center gap-6">
                      <span className="text-4xl font-serif text-sun/30 font-bold">02</span>
                      <div className="text-left">
                        <h4 className="text-xl font-serif text-ink font-semibold">Eksplorasi & Relaksasi</h4>
                        <p className="text-sm text-ink/50 uppercase tracking-widest mt-1">Seminyak - Canggu</p>
                      </div>
                    </div>
                    {activeDay === 2 ? <ChevronUp className="text-ink/50" /> : <ChevronDown className="text-ink/50" />}
                  </button>
                  
                  <div className={`px-8 pb-8 pt-4 border-t border-ink/5 transition-all duration-300 ${activeDay === 2 ? 'block' : 'hidden'}`}>
                    <p className="text-ink/70 mb-8 leading-relaxed">Hari kedua didedikasikan untuk memanjakan diri dan menikmati gaya hidup pesisir Bali yang trendi.</p>
                    
                    <div className="space-y-6 relative before:absolute before:inset-y-0 before:left-[11px] before:w-px before:bg-ink/10">
                      <div className="flex gap-6 relative">
                        <div className="w-6 h-6 rounded-full bg-sand border-2 border-sun flex items-center justify-center shrink-0 z-10 mt-1">
                          <div className="w-2 h-2 rounded-full bg-sun"></div>
                        </div>
                        <div>
                          <span className="text-sm font-bold text-ink/50 uppercase tracking-widest block mb-1">08:00 WITA</span>
                          <h5 className="text-lg font-serif text-ink font-semibold mb-2">Floating Breakfast</h5>
                          <p className="text-ink/70 text-sm">Sarapan disajikan mengapung di kolam renang pribadi villa Anda.</p>
                        </div>
                      </div>
                      
                      <div className="flex gap-6 relative">
                        <div className="w-6 h-6 rounded-full bg-sand border-2 border-ocean flex items-center justify-center shrink-0 z-10 mt-1">
                          <div className="w-2 h-2 rounded-full bg-ocean"></div>
                        </div>
                        <div>
                          <span className="text-sm font-bold text-ink/50 uppercase tracking-widest block mb-1">10:30 WITA</span>
                          <h5 className="text-lg font-serif text-ink font-semibold mb-2">Balinese Couple Spa</h5>
                          <p className="text-ink/70 text-sm">Perawatan spa tradisional selama 2 jam untuk meremajakan tubuh dan pikiran.</p>
                        </div>
                      </div>
                      
                      <div className="flex gap-6 relative">
                        <div className="w-6 h-6 rounded-full bg-sand border-2 border-sun flex items-center justify-center shrink-0 z-10 mt-1">
                          <div className="w-2 h-2 rounded-full bg-sun"></div>
                        </div>
                        <div>
                          <span className="text-sm font-bold text-ink/50 uppercase tracking-widest block mb-1">16:00 WITA</span>
                          <h5 className="text-lg font-serif text-ink font-semibold mb-2">Sunset di Beach Club</h5>
                          <p className="text-ink/70 text-sm">Akses VIP dengan daybed di salah satu beach club premium di Canggu untuk menikmati matahari terbenam.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Day 3 & 4 (Simplified for demo) */}
                <div className="border border-ink/10 rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow opacity-70">
                  <div className="w-full px-8 py-6 flex items-center justify-between bg-sand-dark/30">
                    <div className="flex items-center gap-6">
                      <span className="text-4xl font-serif text-ink/20 font-bold">03</span>
                      <div className="text-left">
                        <h4 className="text-xl font-serif text-ink font-semibold">Magisnya Ubud</h4>
                        <p className="text-sm text-ink/50 uppercase tracking-widest mt-1">Tegalalang - Kintamani</p>
                      </div>
                    </div>
                    <ChevronDown className="text-ink/30" />
                  </div>
                </div>
                
                <div className="border border-ink/10 rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow opacity-70">
                  <div className="w-full px-8 py-6 flex items-center justify-between bg-sand-dark/30">
                    <div className="flex items-center gap-6">
                      <span className="text-4xl font-serif text-ink/20 font-bold">04</span>
                      <div className="text-left">
                        <h4 className="text-xl font-serif text-ink font-semibold">Sampai Jumpa Bali</h4>
                        <p className="text-sm text-ink/50 uppercase tracking-widest mt-1">Ubud - Bandara</p>
                      </div>
                    </div>
                    <ChevronDown className="text-ink/30" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Gallery */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeUp} className="text-3xl font-serif text-ink mb-8 flex items-center gap-3">
                <Camera className="text-sun" /> Galeri Perjalanan
              </motion.h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <motion.img variants={fadeUp} src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2038&auto=format&fit=crop" alt="Gallery" className="w-full aspect-square object-cover rounded-xl hover:opacity-90 transition-opacity cursor-pointer" referrerPolicy="no-referrer" />
                <motion.img variants={fadeUp} src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=2070&auto=format&fit=crop" alt="Gallery" className="w-full aspect-square object-cover rounded-xl hover:opacity-90 transition-opacity cursor-pointer" referrerPolicy="no-referrer" />
                <motion.img variants={fadeUp} src="https://images.unsplash.com/photo-1559628233-eb1b1a45564b?q=80&w=1935&auto=format&fit=crop" alt="Gallery" className="w-full aspect-square object-cover rounded-xl hover:opacity-90 transition-opacity cursor-pointer" referrerPolicy="no-referrer" />
                <motion.img variants={fadeUp} src="https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?q=80&w=2070&auto=format&fit=crop" alt="Gallery" className="w-full aspect-square object-cover rounded-xl hover:opacity-90 transition-opacity cursor-pointer" referrerPolicy="no-referrer" />
                <motion.img variants={fadeUp} src="https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2070&auto=format&fit=crop" alt="Gallery" className="w-full aspect-square object-cover rounded-xl hover:opacity-90 transition-opacity cursor-pointer md:col-span-2" referrerPolicy="no-referrer" />
              </div>
            </motion.div>
          </div>

          {/* Right Column: Booking Card (Desktop) */}
          <div className="hidden lg:block relative">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="sticky top-32 bg-white p-8 rounded-3xl shadow-xl border border-ink/5"
            >
              <div className="mb-6 pb-6 border-b border-ink/10">
                <span className="text-sm text-ink/50 uppercase tracking-widest block mb-2 font-medium">Harga Mulai Dari</span>
                <div className="flex items-end gap-2">
                  <span className="text-4xl font-serif font-bold text-ocean">Rp 4.500.000</span>
                  <span className="text-ink/50 mb-1">/pax</span>
                </div>
                <p className="text-xs text-ink/40 mt-2">*Harga dapat berubah sesuai musim liburan</p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink/70">Durasi</span>
                  <span className="font-semibold text-ink">4 Hari 3 Malam</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink/70">Tipe Tour</span>
                  <span className="font-semibold text-ink">Private (Min. 2 Pax)</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink/70">Akomodasi</span>
                  <span className="font-semibold text-ink">Villa Bintang 5</span>
                </div>
              </div>

              <button className="w-full bg-sun text-sand py-4 rounded-full text-sm uppercase tracking-widest font-bold hover:bg-ocean transition-colors shadow-lg hover:shadow-xl mb-4">
                Pesan Sekarang
              </button>
              <button className="w-full bg-transparent text-ink border border-ink/20 py-4 rounded-full text-sm uppercase tracking-widest font-bold hover:bg-sand-dark transition-colors">
                Tanya via WhatsApp
              </button>

              <div className="mt-8 pt-6 border-t border-ink/10">
                <h4 className="font-serif font-semibold text-ink mb-4">Termasuk:</h4>
                <ul className="space-y-2 text-sm text-ink/70">
                  <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-leaf" /> Akomodasi 3 Malam</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-leaf" /> Transportasi Private AC</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-leaf" /> Tiket Masuk Wisata</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-leaf" /> Makan Sesuai Itinerary</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-leaf" /> Driver merangkap Guide</li>
                </ul>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* Sticky Booking Bar (Mobile) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-ink/10 p-4 z-50 lg:hidden flex items-center justify-between shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        <div>
          <span className="text-xs text-ink/50 uppercase tracking-widest block mb-0.5">Mulai dari</span>
          <span className="text-xl font-serif font-bold text-ocean">Rp 4.500.000</span>
        </div>
        <button className="bg-sun text-sand px-8 py-3 rounded-full text-sm uppercase tracking-widest font-bold shadow-lg">
          Pesan
        </button>
      </div>
    </main>
  );
}
