import React from "react";
import { motion } from "motion/react";
import { ShieldCheck, Truck, UtensilsCrossed, Building2 } from "lucide-react";

export function About() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-24 md:py-32 flex items-center justify-center overflow-hidden bg-black text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="/store_about_1784485121213.png"
            alt="About NANASIS"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black mb-6 tracking-tighter"
          >
            About <span className="text-accent">NANASIS</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 font-medium max-w-2xl mx-auto"
          >
            Original Kitchen and Household Items, Imported and Trusted.
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-primary/5"></div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-card p-8 md:p-12 rounded-3xl border border-border/20 shadow-xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-4xl font-black text-primary">Our Story</h2>
              <span className="bg-accent text-primary px-4 py-1 text-sm font-bold uppercase tracking-widest rounded-full">
                Women-Owned Business
              </span>
            </div>
            
            <div className="space-y-6 text-lg md:text-xl font-medium text-foreground/90 leading-relaxed">
              <p>
                Founded and operated in the bustling heart of <span className="text-accent font-black">Ebute Ero Market, Lagos</span>, 
                <span className="text-accent font-black"> NANASIS International Ventures Limited</span> is a proud women-owned enterprise dedicated to transforming Nigerian homes.
              </p>
              <p>
                We believe that the kitchen is the heart of every home. That's why we don't just sell products; we provide 
                <span className="text-accent font-black"> authentic, durable, and premium</span> household items that stand the test of time. 
                Every piece in our inventory is carefully imported and vetted to ensure it meets our rigorous standards for quality and functionality.
              </p>
              <p>
                From professional-grade cookware to elegant dining sets, NANASIS represents trust, quality, and a commitment to making every household's daily routine a beautiful experience.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-black text-center mb-12">What We Stand For</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Original Quality",
                description:
                  "100% authentic and premium household items imported for durability.",
              },
              {
                icon: UtensilsCrossed,
                title: "Extensive Selection",
                description:
                  "From cookware to modern appliances, everything your kitchen needs.",
              },
              {
                icon: Truck,
                title: "Nationwide Delivery",
                description:
                  "Fast and secure delivery to your doorstep across Nigeria.",
              },
              {
                icon: Building2,
                title: "Wholesale & Retail",
                description:
                  "Special pricing available for bulk purchases and distributors.",
              },
            ].map((value, index) => (
               <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-accent text-primary rounded-full mb-4">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-lg mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-black mb-4">Visit Our Store</h2>
          <p className="text-xl mb-2">Block MP Shop 18, Ebute Ero Market</p>
          <p className="text-xl mb-2">Lagos Island, Lagos</p>
          <p className="text-primary-foreground/80 mb-6">
            Open Monday - Saturday, 9am - 6pm
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/2347033801409"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#25D366] text-white px-8 py-4 rounded-lg font-bold hover:scale-105 transition-transform"
            >
              Chat on WhatsApp
            </a>
            <a
              href="tel:+2347033801409"
              className="inline-block bg-transparent border-2 border-primary-foreground px-8 py-4 rounded-lg font-bold hover:bg-primary-foreground hover:text-primary transition-colors"
            >
              Call Us (0703 380 1409)
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
