import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Calendar, MapPin, ArrowRight, Sparkles } from 'lucide-react';

export default function Event() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const backgroundY = useTransform(heroScroll, [0, 1], ["0%", "40%"]);
  const textY = useTransform(heroScroll, [0, 1], ["0%", "100%"]);
  const opacity = useTransform(heroScroll, [0, 0.8], [1, 0]);

  const featuresRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: featuresScroll } = useScroll({
    target: featuresRef,
    offset: ["start end", "end start"]
  });
  
  const scale = useTransform(featuresScroll, [0, 0.5], [0.8, 1]);

  return (
    <main className="bg-ink text-sand min-h-screen overflow-hidden selection:bg-sun selection:text-ink">
      {/* Hero Parallax Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: backgroundY }}
        >
          <img 
            src="https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2070&auto=format&fit=crop" 
            alt="Bali Retreat" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent to-ink"></div>
        </motion.div>

        <motion.div 
          className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-20"
          style={{ y: textY, opacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="text-sun uppercase tracking-[0.3em] text-sm font-semibold mb-6 block flex items-center justify-center gap-2">
              <Sparkles size={16} /> Exclusive Retreat 2026
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-sand mb-8 leading-[0.9] tracking-tight">
              Awaken <br/><span className="italic font-light text-sun-light">Your Soul</span>
            </h1>
            <p className="text-xl md:text-2xl text-sand/80 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
              A 7-day immersive journey of mindfulness, culture, and profound connection in the heart of Bali.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Immersive Intro Section */}
      <section className="py-32 px-6 relative z-20 bg-ink">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-serif leading-tight mb-10"
          >
            Leave the noise behind. <br/>
            <span className="italic text-ocean/80">Step into serenity.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-sand/60 font-light leading-relaxed"
          >
            Join an intimate group of 12 seekers for a transformative week. 
            We blend ancient Balinese healing traditions with modern wellness practices, 
            set against the breathtaking backdrop of untouched rainforests and sacred temples.
          </motion.p>
        </div>
      </section>

      {/* Sticky Scroll Details */}
      <section className="py-20 px-6 relative z-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="lg:sticky lg:top-40 h-fit">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-5xl font-serif mb-8">The Experience</h3>
              <p className="text-sand/60 text-lg mb-10 leading-relaxed">
                Every detail is curated to foster deep restoration. From sunrise yoga overlooking the Ayung River to private water purification ceremonies with local priests.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-xl border-b border-sand/10 pb-6">
                  <Calendar className="text-sun" size={28} />
                  <span>August 12 - 18, 2026</span>
                </div>
                <div className="flex items-center gap-4 text-xl border-b border-sand/10 pb-6">
                  <MapPin className="text-sun" size={28} />
                  <span>Mandapa Reserve, Ubud</span>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="space-y-32 pt-10 lg:pt-0">
            {[
              {
                title: "Sacred Silence",
                desc: "Begin your journey with a 24-hour guided silent retreat to disconnect from the digital world and reconnect with your inner voice.",
                img: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?q=80&w=1980&auto=format&fit=crop"
              },
              {
                title: "Healing Waters",
                desc: "Participate in a traditional Melukat (water purification) ceremony at a secluded 11th-century water temple.",
                img: "https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?q=80&w=1935&auto=format&fit=crop"
              },
              {
                title: "Nourishing Cuisine",
                desc: "Enjoy plant-based, farm-to-table meals prepared by our private holistic chef using ingredients sourced from local organic gardens.",
                img: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=2070&auto=format&fit=crop"
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="group"
              >
                <div className="overflow-hidden rounded-2xl mb-8 aspect-[4/3]">
                  <motion.img 
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.7 }}
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="text-3xl font-serif mb-4">{item.title}</h4>
                <p className="text-sand/60 text-lg leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Large Scale Image Reveal */}
      <section ref={featuresRef} className="py-32 overflow-hidden bg-ink">
        <motion.div 
          style={{ scale }}
          className="max-w-7xl mx-auto px-6"
        >
          <div className="relative rounded-3xl overflow-hidden aspect-video">
            <img 
              src="https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?q=80&w=2070&auto=format&fit=crop" 
              alt="Yoga Pavilion" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-ink/40 flex items-center justify-center">
              <h2 className="text-5xl md:text-8xl font-serif text-sand text-center">
                Find Your <br/><span className="italic text-sun">Center</span>
              </h2>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Final CTA */}
      <section className="py-40 px-6 relative z-20 text-center border-t border-sand/10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-5xl md:text-7xl font-serif mb-8">Ready to Transform?</h2>
          <p className="text-xl text-sand/60 mb-12">Only 4 spots remaining for the August 2026 retreat.</p>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-sun text-ink px-12 py-5 rounded-full text-sm uppercase tracking-widest font-bold hover:bg-sun-light transition-colors flex items-center gap-3 mx-auto"
          >
            Apply Now <ArrowRight size={18} />
          </motion.button>
        </motion.div>
      </section>
    </main>
  );
}
