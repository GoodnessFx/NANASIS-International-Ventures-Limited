import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { 
  ArrowRight, 
  ShieldCheck, 
  MapPin, 
  Star, 
  Banknote, 
  Ship, 
  Package, 
  Clock, 
  Phone
} from "lucide-react";
import { products } from "../data/products";
import { motion, AnimatePresence } from "motion/react";
import { WhatsAppIcon } from "../components/ui/WhatsAppIcon";

const HERO_VIDEOS = [
  "https://assets.mixkit.co/videos/preview/mixkit-kitchen-interior-with-modern-cookware-39958-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-cooking-in-a-modern-kitchen-40069-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-cutting-vegetables-in-a-kitchen-40070-large.mp4"
];

const fadeInUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export function Home() {
  const [videoIndex, setVideoIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setVideoIndex((prev) => (prev + 1) % HERO_VIDEOS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleWhatsAppOrder = (productName: string) => {
    const message = encodeURIComponent(
      `Hi, I am interested in ${productName} from NANASIS International Ventures.`
    );
    window.open(`https://wa.me/2347033801409?text=${message}`, "_blank");
  };

  const handleBulkInquiry = () => {
    const message = encodeURIComponent(
      `Hi NANASIS, I'd like to make a bulk/wholesale inquiry for import and export services.`
    );
    window.open(`https://wa.me/2347033801409?text=${message}`, "_blank");
  };

  // Grouping products by the requested sections
  const kitchenTools = products.filter((p) => ["utensils", "cutlery"].includes(p.category)).slice(0, 4);
  const householdEssentials = products.filter((p) => ["appliances", "organization"].includes(p.category)).slice(0, 4);
  const cookwareStorage = products.filter((p) => ["cookware", "storage", "bakeware"].includes(p.category)).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);

  const ProductGrid = ({ title, items }: { title: string, items: typeof products }) => (
    <div className="mb-16">
      <motion.div 
        variants={fadeInUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="flex justify-between items-end mb-6 border-b border-border/20 pb-3"
      >
        <h3 className="text-2xl md:text-3xl font-black text-primary uppercase tracking-wider">{title}</h3>
      </motion.div>
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {items.map((product) => (
          <motion.div
            key={product.id}
            variants={fadeInUpVariants}
            className="group bg-white rounded-xl overflow-hidden shadow-sm border border-border/30 hover:shadow-xl transition-all duration-300 flex flex-col"
          >
            <div className="relative overflow-hidden bg-white min-h-[220px] max-h-[240px] flex items-center justify-center p-4">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-40 object-contain group-hover:scale-110 transition-transform duration-500 ease-out"
              />
              {product.isNew && (
                <span className="absolute top-4 right-4 bg-accent text-primary px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-sm">
                  New
                </span>
              )}
            </div>
            
            <div className="p-4 flex flex-col flex-1 border-t border-border/10 bg-muted/10">
              <h4 className="font-bold text-base md:text-lg mb-1 leading-tight line-clamp-1 text-primary">
                {product.name}
              </h4>
              <p className="text-xs md:text-sm text-muted-foreground mb-3 line-clamp-1">{product.description}</p>
              
              <div className="mt-auto flex flex-col gap-3">
                <p className="font-black text-lg md:text-xl text-accent">
                  ₦{product.price.toLocaleString()}
                </p>
                <button
                  onClick={() => handleWhatsAppOrder(product.name)}
                  className="w-full bg-[#25D366] text-white px-4 py-2.5 rounded-lg hover:bg-[#128C7E] transition-colors font-bold uppercase tracking-widest text-[10px] md:text-xs flex items-center justify-center gap-2 shadow-sm hover:shadow-md"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Order on WhatsApp
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );

  return (
    <div className="w-full overflow-hidden">
      {/* 1. Hero Section (Tightened & Loop Video Slider) */}
      <section className="relative h-[65vh] md:h-[75vh] min-h-[450px] md:min-h-[550px] flex items-center justify-center bg-black overflow-hidden">
        {/* Background Video Slideshow */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.video
              key={videoIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
              poster="/hero_banner_1784484996134.png"
            >
              <source src={HERO_VIDEOS[videoIndex]} type="video/mp4" />
            </motion.video>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/45 to-black/80 z-10"></div>
        </div>

        {/* Hero Content (Centered with adjusted padding) */}
        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto w-full py-8 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1 mb-4 md:mb-6 border border-accent/30 bg-accent/20 rounded-full backdrop-blur-sm"
          >
            <span className="text-white text-xs md:text-sm font-bold tracking-[0.2em] md:tracking-[0.3em] uppercase drop-shadow-md">
              Premium Household Essentials
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black font-bebas tracking-tighter mb-4 md:mb-6 text-white leading-[0.95] drop-shadow-lg"
          >
            THE HEART OF <br />
            <span className="text-accent">YOUR HOME.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-sm sm:text-base md:text-lg lg:text-xl mb-6 md:mb-8 text-white/90 max-w-xl md:max-w-2xl mx-auto font-medium drop-shadow-md leading-relaxed"
          >
            Original Kitchen and Household Items, Imported and Trusted. 
            Elevate your cooking experience with NANASIS.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="flex justify-center"
          >
            <button
              onClick={() => {
                const message = encodeURIComponent("Hi NANASIS, I would like to make an order!");
                window.open(`https://wa.me/2347033801409?text=${message}`, "_blank");
              }}
              className="group relative inline-flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 md:px-10 py-3.5 md:py-4.5 rounded-lg font-black uppercase tracking-widest text-xs md:text-sm transition-all hover:bg-[#128C7E] hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:scale-105"
            >
              <WhatsAppIcon className="w-5 h-5 md:w-6 md:h-6" />
              <span>Order on WhatsApp</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. Why Shop With Us Section (Scroll-animated) */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2 
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl md:text-5xl font-black text-center mb-12 md:mb-16 text-primary uppercase tracking-tighter"
          >
            Why Shop With <span className="text-accent">Us</span>
          </motion.h2>
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 text-center"
          >
            <motion.div 
              variants={fadeInUpVariants}
              className="flex flex-col items-center bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-border/20 hover:shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 bg-accent/10 text-accent rounded-full flex items-center justify-center mb-4 md:mb-6">
                <ShieldCheck className="w-8 h-8 md:w-10 md:h-10" />
              </div>
              <h3 className="font-black text-lg md:text-xl mb-2 md:mb-3 text-primary uppercase tracking-wider">Original Imported Products</h3>
              <p className="text-xs md:text-sm text-muted-foreground font-medium leading-relaxed">
                We guarantee 100% authentic, high-quality household and kitchen goods sourced directly from trusted global manufacturers.
              </p>
            </motion.div>
            
            <motion.div 
              variants={fadeInUpVariants}
              className="flex flex-col items-center bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-border/20 hover:shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 bg-accent/10 text-accent rounded-full flex items-center justify-center mb-4 md:mb-6">
                <Banknote className="w-8 h-8 md:w-10 md:h-10" />
              </div>
              <h3 className="font-black text-lg md:text-xl mb-2 md:mb-3 text-primary uppercase tracking-wider">Fair & Honest Pricing</h3>
              <p className="text-xs md:text-sm text-muted-foreground font-medium leading-relaxed">
                Premium quality shouldn't break the bank. We offer the most competitive rates in the market for all our items.
              </p>
            </motion.div>

            <motion.div 
              variants={fadeInUpVariants}
              className="flex flex-col items-center bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-border/20 hover:shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 bg-accent/10 text-accent rounded-full flex items-center justify-center mb-4 md:mb-6">
                <Star className="w-8 h-8 md:w-10 md:h-10" />
              </div>
              <h3 className="font-black text-lg md:text-xl mb-2 md:mb-3 text-primary uppercase tracking-wider">Trusted Women-Owned</h3>
              <p className="text-xs md:text-sm text-muted-foreground font-medium leading-relaxed">
                We are a proudly women-owned business built on integrity, reliability, and excellent customer service.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3. Shop Section (Categorized) */}
      <section className="py-20 md:py-24 px-4 max-w-7xl mx-auto bg-background">
        <motion.div 
          variants={fadeInUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black font-bebas tracking-tighter mb-4 text-primary">
            OUR <span className="text-accent">COLLECTION</span>
          </h2>
          <p className="text-sm md:text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
            Explore our curated selection of premium kitchen and household essentials.
          </p>
        </motion.div>

        <ProductGrid title="Kitchen Tools & Utensils" items={kitchenTools} />
        <ProductGrid title="Household Essentials" items={householdEssentials} />
        <ProductGrid title="Cookware & Storage" items={cookwareStorage} />
        
        {newArrivals.length > 0 && (
          <ProductGrid title="New Arrivals" items={newArrivals} />
        )}

        <motion.div 
          variants={fadeInUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mt-8 md:mt-12"
        >
          <Link
            to="/shop"
            className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 md:px-10 py-4 md:py-5 rounded-lg font-black uppercase tracking-widest text-xs md:text-sm hover:bg-accent transition-colors hover:shadow-lg"
          >
            View Full Catalog
            <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
          </Link>
        </motion.div>
      </section>

      {/* 4. About Section */}
      <section className="py-20 md:py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/store_about_1784485121213.png"
            alt="About NANASIS"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/70"></div>
        </div>
        <motion.div 
          variants={fadeInUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-4 relative z-10 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-black mb-6 md:mb-8 text-accent uppercase tracking-wider">
            Who We Are
          </h2>
          <p className="text-lg md:text-2xl lg:text-3xl leading-relaxed font-medium">
            "NANASIS International Ventures Limited imports and sells original kitchen and household items at the best price rate. Based at Ebute Ero Market in Lagos Island, we are a proudly women owned business built on trust, quality, and fair pricing."
          </p>
        </motion.div>
      </section>

      {/* 5. Location & Store Hours */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              variants={fadeInUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-black mb-6 md:mb-8 text-primary uppercase tracking-tighter">
                Visit Our <span className="text-accent">Store</span>
              </h2>
              <div className="space-y-6 md:space-y-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 md:p-4 bg-accent/10 text-accent rounded-xl">
                    <MapPin className="w-6 h-6 md:w-8 md:h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-black mb-1.5 md:text-primary">Store Location</h3>
                    <p className="text-sm md:text-lg text-muted-foreground font-medium mb-3">
                      Block MP Shop 18, Ebute Ero Market,<br />
                      Lagos Island, Lagos.
                    </p>
                    <p className="text-accent text-xs md:text-sm font-bold bg-accent/5 inline-block px-3 py-1.5 rounded border border-accent/20 leading-snug max-w-full">
                      📍 Directions: Near the currency exchange area, ask for Victor's shop.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 md:p-4 bg-accent/10 text-accent rounded-xl">
                    <Clock className="w-6 h-6 md:w-8 md:h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-black mb-1.5 md:text-primary">Business Hours</h3>
                    <ul className="text-sm md:text-lg text-muted-foreground font-medium space-y-1">
                      <li>Monday - Saturday: <span className="text-primary font-bold">9:00 AM - 6:00 PM</span></li>
                      <li>Sunday: <span className="text-primary font-bold">Closed</span></li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              variants={fadeInUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="h-[350px] sm:h-[450px] lg:h-[500px] w-full rounded-2xl overflow-hidden border-4 md:border-8 border-muted shadow-2xl relative"
            >
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.5513783515865!2d3.3820!3d6.4520!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b1b3b3b3b3b%3A0x103b8b1b3b3b3b3b!2sEbute%20Ero%20Market!5e0!3m2!1sen!2sng!4v1620000000000!5m2!1sen!2sng" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy"
                title="Ebute Ero Market Location"
                className="absolute inset-0"
              ></iframe>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. Trust Section */}
      <section className="py-16 md:py-20 bg-muted border-y border-border/10">
        <motion.div 
          variants={fadeInUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-4 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-black mb-6 text-primary uppercase tracking-wider">Trusted by Families</h2>
          <div className="flex justify-center items-center gap-1.5 mb-6 md:mb-8">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="w-8 h-8 md:w-10 md:h-10 text-[#FFD700] fill-[#FFD700] drop-shadow-sm" />
            ))}
          </div>
          <p className="text-xl md:text-2xl font-bold text-primary mb-10 md:mb-12 px-2 leading-relaxed">
            "Excellent quality and amazing customer service. My go-to store for all kitchen items!"
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-5 md:p-6 rounded-xl border border-border/20 shadow-sm text-left">
              <div className="flex text-[#FFD700] mb-3">
                <Star className="w-4 h-4 fill-[#FFD700]" /><Star className="w-4 h-4 fill-[#FFD700]" /><Star className="w-4 h-4 fill-[#FFD700]" /><Star className="w-4 h-4 fill-[#FFD700]" /><Star className="w-4 h-4 fill-[#FFD700]" />
              </div>
              <p className="text-xs md:text-sm text-muted-foreground italic mb-4">"The cookware sets I bought are authentic and heavy-duty. Totally worth the price."</p>
              <p className="font-bold text-xs md:text-sm">- Mrs. Adebayo</p>
            </div>
            <div className="bg-white p-5 md:p-6 rounded-xl border border-border/20 shadow-sm text-left opacity-70 border-dashed">
              <div className="h-4 w-24 bg-muted rounded mb-3"></div>
              <p className="text-xs md:text-sm text-muted-foreground italic mb-4">Space reserved for your glowing review after your next purchase!</p>
              <div className="h-4 w-32 bg-muted rounded"></div>
            </div>
            <div className="bg-white p-5 md:p-6 rounded-xl border border-border/20 shadow-sm text-left opacity-70 border-dashed">
              <div className="h-4 w-24 bg-muted rounded mb-3"></div>
              <p className="text-xs md:text-sm text-muted-foreground italic mb-4">Space reserved for your glowing review after your next purchase!</p>
              <div className="h-4 w-32 bg-muted rounded"></div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 7. Import and Export Services */}
      <section className="py-20 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12 bg-white/5 p-6 md:p-12 rounded-3xl border border-white/10 shadow-2xl backdrop-blur-sm"
          >
            <div className="lg:w-1/2">
              <div className="inline-flex items-center justify-center p-3 bg-accent/20 rounded-2xl mb-4 md:mb-6">
                <Ship className="w-10 h-10 md:w-12 md:h-12 text-accent" />
              </div>
              <h2 className="text-3xl md:text-5xl font-black mb-4 md:mb-6 uppercase tracking-tighter text-white">
                Import & Export <span className="text-accent">Services</span>
              </h2>
              <p className="text-sm md:text-lg lg:text-xl text-primary-foreground/90 leading-relaxed font-medium mb-6 md:mb-8">
                NANASIS also handles direct importing of household and kitchen goods for bulk buyers, retailers, and businesses, not just individual customers. We provide reliable sourcing and wholesale pricing for large orders.
              </p>
              
              <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10 text-sm md:text-base">
                <li className="flex items-center gap-3">
                  <div className="bg-accent rounded-full p-1"><ShieldCheck className="w-4 h-4 md:w-5 md:h-5 text-primary" /></div>
                  <span className="font-bold text-base md:text-lg">Direct Sourcing</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="bg-accent rounded-full p-1"><Package className="w-4 h-4 md:w-5 md:h-5 text-primary" /></div>
                  <span className="font-bold text-base md:text-lg">Bulk & Wholesale Pricing</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="bg-accent rounded-full p-1"><Ship className="w-4 h-4 md:w-5 md:h-5 text-primary" /></div>
                  <span className="font-bold text-base md:text-lg">Reliable Freight Logistics</span>
                </li>
              </ul>

              <button
                onClick={handleBulkInquiry}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-accent text-primary px-6 md:px-8 py-3.5 md:py-5 rounded-lg font-black uppercase tracking-widest text-xs md:text-sm hover:scale-105 transition-transform shadow-lg"
              >
                <WhatsAppIcon className="w-5 h-5 md:w-6 md:h-6" />
                Business & Bulk Inquiries
              </button>
            </div>
            
            <div className="lg:w-1/2 grid grid-cols-2 gap-4 w-full mt-8 lg:mt-0 text-center">
               <div className="bg-white/10 rounded-2xl p-4 md:p-6 border border-white/5 backdrop-blur-sm transform translate-y-4 md:translate-y-8">
                  <h4 className="font-black text-2xl md:text-4xl text-accent mb-1.5">500+</h4>
                  <p className="font-medium text-xs md:text-sm text-primary-foreground/80">Containers Imported</p>
               </div>
               <div className="bg-white/10 rounded-2xl p-4 md:p-6 border border-white/5 backdrop-blur-sm">
                  <h4 className="font-black text-2xl md:text-4xl text-accent mb-1.5">50+</h4>
                  <p className="font-medium text-xs md:text-sm text-primary-foreground/80">Wholesale Partners</p>
               </div>
               <div className="bg-white/10 rounded-2xl p-4 md:p-6 border border-white/5 backdrop-blur-sm transform translate-y-4 md:translate-y-8">
                  <h4 className="font-black text-2xl md:text-4xl text-accent mb-1.5">100%</h4>
                  <p className="font-medium text-xs md:text-sm text-primary-foreground/80">Quality Assured</p>
               </div>
               <div className="bg-white/10 rounded-2xl p-4 md:p-6 border border-white/5 backdrop-blur-sm">
                  <h4 className="font-black text-2xl md:text-4xl text-accent mb-1.5">10+</h4>
                  <p className="font-medium text-xs md:text-sm text-primary-foreground/80">Years Experience</p>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 8. Contact & Quick Info (Footer block on Home) */}
      <section className="py-16 md:py-20 bg-background text-primary">
        <motion.div 
          variants={fadeInUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-4 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-black mb-6 md:mb-8 uppercase tracking-wider">Ready to Upgrade Your Kitchen?</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6 mb-8 md:mb-12">
            <a 
              href="tel:07033801409"
              className="flex items-center justify-center gap-3 bg-white border-2 border-primary px-6 md:px-8 py-3.5 md:py-4 rounded-xl font-bold hover:bg-primary hover:text-white transition-colors text-xs md:text-sm uppercase tracking-wider"
            >
              <Phone className="w-5 h-5" />
              Call 0703 380 1409
            </a>
            <button
              onClick={() => {
                const message = encodeURIComponent("Hi NANASIS, I'd like to get in touch.");
                window.open(`https://wa.me/2347033801409?text=${message}`, "_blank");
              }}
              className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-6 md:px-8 py-3.5 md:py-4 rounded-xl font-bold hover:bg-[#128C7E] transition-colors shadow-md text-xs md:text-sm uppercase tracking-wider"
            >
              <WhatsAppIcon className="w-5 h-5" />
              WhatsApp Us
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
