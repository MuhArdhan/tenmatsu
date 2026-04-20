"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#1A1A1A] selection:bg-brand-500 selection:text-white font-inter">
      {/* Navigation */}
      <nav className="absolute top-0 w-full px-8 md:px-16 py-8 flex justify-between items-center z-50">
        <div className="font-outfit text-2xl font-medium tracking-widest uppercase">Tenmatsu</div>
        <div className="hidden md:flex gap-12">
          <a href="#ethos" className="text-sm tracking-widest uppercase hover:text-brand-600 transition-colors">Ethos</a>
          <a href="#menu" className="text-sm tracking-widest uppercase hover:text-brand-600 transition-colors">Menu</a>
          <a href="#gallery" className="text-sm tracking-widest uppercase hover:text-brand-600 transition-colors">Gallery</a>
          <a href="#visit" className="text-sm tracking-widest uppercase hover:text-brand-600 transition-colors">Visit</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[100vh] w-full flex items-center justify-center overflow-hidden">
        <Image 
          src="/images/hero-v2.png" 
          alt="Minimalist Matcha Setup" 
          fill 
          priority
          sizes="100vw"
          className="object-cover object-center w-full h-full scale-[1.02] 2xl:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40"></div>
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="font-outfit text-5xl md:text-8xl font-light mb-6 tracking-tight"
          >
            The Art of Silence
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="font-inter text-lg md:text-xl font-light max-w-xl mx-auto tracking-wide text-white/90"
          >
            A sanctuary of taste, where every drop of matcha is a mindful pause.
          </motion.p>
        </div>
      </section>

      {/* Ethos Section */}
      <section id="ethos" className="py-32 px-8 md:px-16 bg-[#FAFAFA]">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <span className="block text-brand-600 text-sm tracking-[0.2em] uppercase mb-8">Our Philosophy</span>
          <h2 className="font-outfit text-3xl md:text-5xl font-light leading-snug text-[#1A1A1A]">
            Rooted in Japanese tradition, crafted for the modern soul. We believe in simplicity, purity, and the transformative power of a perfect cup.
          </h2>
        </motion.div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 px-8 md:px-16 bg-white border-y border-gray-100">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="font-outfit text-4xl md:text-5xl font-light mb-4 text-[#1A1A1A]">The Menu</h2>
              <p className="text-gray-500 font-light max-w-md">Ceremonial grade matcha sourced directly from Uji, Japan, prepared with reverence and modern intention.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
            {/* Left: Signature Images */}
            <div className="flex flex-col gap-12">
              <div className="group cursor-default relative h-[400px] md:h-[500px] w-full overflow-hidden rounded-sm bg-gray-50">
                <Image 
                  src="/images/menu-drink.png" 
                  alt="Iced Strawberry Matcha" 
                  fill 
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="group cursor-default relative h-[400px] md:h-[500px] w-full overflow-hidden rounded-sm bg-gray-50 md:ml-12">
                <Image 
                  src="/images/menu-dessert.png" 
                  alt="Matcha Mille Crepe" 
                  fill 
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </div>

            {/* Right: Full Menu List */}
            <div className="flex flex-col gap-16 pt-0 lg:pt-12">
              {/* Category: Ceremonial Matcha */}
              <div>
                <h3 className="font-outfit text-2xl tracking-widest uppercase mb-8 border-b border-gray-200 pb-4">Matcha Core</h3>
                <ul className="flex flex-col gap-8">
                  <li className="flex flex-col">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="font-outfit text-xl font-light">Usucha (Thin Tea)</h4>
                      <span className="font-medium text-sm">$6.5</span>
                    </div>
                    <p className="text-gray-500 font-light text-sm">Pure ceremonial grade matcha whisked with water.</p>
                  </li>
                  <li className="flex flex-col">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="font-outfit text-xl font-light">Signature Matcha Latte</h4>
                      <span className="font-medium text-sm">$7.0</span>
                    </div>
                    <p className="text-gray-500 font-light text-sm">Ceremonial matcha, choice of whole, oat, or almond milk.</p>
                  </li>
                  <li className="flex flex-col">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="font-outfit text-xl font-light">Strawberry Matcha Craze <span className="text-xs ml-2 text-brand-600 bg-brand-50 px-2 py-1 rounded-full">Popular</span></h4>
                      <span className="font-medium text-sm">$8.0</span>
                    </div>
                    <p className="text-gray-500 font-light text-sm">Matcha layered over house-made strawberry compote and oat milk.</p>
                  </li>
                  <li className="flex flex-col">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="font-outfit text-xl font-light">Yuzu Matcha Sparkling</h4>
                      <span className="font-medium text-sm">$8.5</span>
                    </div>
                    <p className="text-gray-500 font-light text-sm">Refreshing blend of matcha, yuzu citrus, and sparkling water.</p>
                  </li>
                </ul>
              </div>

              {/* Category: Sweets */}
              <div>
                <h3 className="font-outfit text-2xl tracking-widest uppercase mb-8 border-b border-gray-200 pb-4">Confections</h3>
                <ul className="flex flex-col gap-8">
                  <li className="flex flex-col">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="font-outfit text-xl font-light">Matcha Mille Crepe</h4>
                      <span className="font-medium text-sm">$12.0</span>
                    </div>
                    <p className="text-gray-500 font-light text-sm">20 delicate crepe layers, alternating with rich matcha infused cream.</p>
                  </li>
                  <li className="flex flex-col">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="font-outfit text-xl font-light">Black Sesame Roll</h4>
                      <span className="font-medium text-sm">$9.5</span>
                    </div>
                    <p className="text-gray-500 font-light text-sm">Soft sponge cake, roasted black sesame cream, and matcha dusting.</p>
                  </li>
                  <li className="flex flex-col">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="font-outfit text-xl font-light">Mochi Trio</h4>
                      <span className="font-medium text-sm">$7.0</span>
                    </div>
                    <p className="text-gray-500 font-light text-sm">Handmade daifuku mochi filled with red bean, matcha, and white chocolate.</p>
                  </li>
                </ul>
              </div>

              {/* Category: Alternative */}
              <div>
                <h3 className="font-outfit text-2xl tracking-widest uppercase mb-8 border-b border-gray-200 pb-4">Alternative</h3>
                <ul className="flex flex-col gap-8">
                  <li className="flex flex-col">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="font-outfit text-xl font-light">Hojicha Latte</h4>
                      <span className="font-medium text-sm">$6.5</span>
                    </div>
                    <p className="text-gray-500 font-light text-sm">Roasted green tea, lower caffeine, nutty flavor profile.</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 px-8 md:px-16 bg-[#FAFAFA]">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <div className="mb-16">
            <h2 className="font-outfit text-4xl font-light mb-4 text-[#1A1A1A]">Spaces</h2>
            <p className="text-gray-500 font-light max-w-md">A glimpse into our sanctuary. Designed to invoke peace and mindfulness.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-8 h-[500px] md:h-[600px] relative overflow-hidden rounded-sm">
              <Image 
                src="/images/space-1.png" 
                alt="Empty Cafe Interior" 
                fill 
                sizes="(max-width: 768px) 100vw, 66vw"
                className="object-cover hover:scale-105 transition-transform duration-1000"
              />
            </div>
            <div className="md:col-span-4 flex flex-col gap-8">
              <div className="h-[300px] md:h-[284px] relative overflow-hidden rounded-sm">
                <Image 
                  src="/images/space-2.png" 
                  alt="Barista Counter" 
                  fill 
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-1000"
                />
              </div>
              <div className="h-[300px] md:h-[284px] relative overflow-hidden rounded-sm">
                <Image 
                  src="/images/space-3.png" 
                  alt="Modern Cafe Exterior" 
                  fill 
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-1000"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Location / Visit Section */}
      <section id="visit" className="py-24 px-8 md:px-16 bg-white">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Hours & Address */}
            <div className="w-full lg:w-1/3 flex flex-col gap-12">
              <div>
                <h2 className="font-outfit text-4xl md:text-5xl font-light mb-4 text-[#1A1A1A]">Visit Us</h2>
                <p className="text-gray-500 font-light">Escape the noise. Find your focus.</p>
              </div>

              <div>
                <h3 className="font-medium tracking-widest uppercase text-sm mb-3 text-[#1A1A1A]">Location</h3>
                <p className="text-gray-500 font-light leading-relaxed">
                  128 Lorem Ipsum<br />
                  Lorem Ipsum<br />
                  Lorem Ipsum, 12190
                </p>
              </div>

              <div>
                <h3 className="font-medium tracking-widest uppercase text-sm mb-3 text-[#1A1A1A]">Hours</h3>
                <ul className="text-gray-500 font-light leading-relaxed flex flex-col gap-2">
                  <li className="flex justify-between border-b border-gray-100 pb-2">
                    <span>Mon – Fri</span>
                    <span>07:00 – 19:00</span>
                  </li>
                  <li className="flex justify-between border-b border-gray-100 pb-2">
                    <span>Sat – Sun</span>
                    <span>08:00 – 21:00</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Map iframe */}
            <div className="w-full lg:w-2/3 h-[500px] relative rounded-sm overflow-hidden bg-gray-100 border border-gray-200 p-2">
              <div className="w-full h-full rounded-sm overflow-hidden" style={{ filter: "grayscale(100%) contrast(120%) opacity(0.9)" }}>
                {/* Embed random beautiful location like Kyoto for aesthetic representation, can be changed easily */}
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13075.760074213328!2d135.7680295!3d35.0069695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x600108d385dcfb07%3A0x62af658650c434ba!2sKyoto%2C%20Japan!5e0!3m2!1sen!2sid!4v1713028302092!5m2!1sen!2sid" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Matchara Location"
                ></iframe>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-8 md:px-16 border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-outfit text-2xl font-medium tracking-widest uppercase text-[#1A1A1A]">Tenmatsu</div>
          
          <div className="flex gap-8 text-sm font-light text-gray-500">
            <a href="#" className="hover:text-[#1A1A1A]">Instagram</a>
            <a href="#" className="hover:text-[#1A1A1A]">Twitter</a>
            <a href="#" className="hover:text-[#1A1A1A]">Location</a>
          </div>

          <div className="text-xs text-gray-400 font-light uppercase tracking-wider">
            © {new Date().getFullYear()} Matchara. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
