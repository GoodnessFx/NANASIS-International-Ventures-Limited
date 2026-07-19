import React, { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { toast } from "sonner";
import { motion } from "motion/react";
import { WhatsAppIcon } from "../components/ui/WhatsAppIcon";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success("Message sent successfully!");
  };

  const handleReset = () => {
    setFormData({ name: "", phone: "", email: "", message: "" });
    setIsSubmitted(false);
  };

  return (
    <div className="min-h-screen">
      {/* Contact Hero */}
      <section className="relative py-24 md:py-32 px-4 overflow-hidden mb-12 min-h-[40vh] md:min-h-[50vh] flex items-center justify-center bg-black">
        <div className="absolute inset-0 z-0">
          <img
            src="/store_about_1784485121213.png"
            alt="NANASIS Store"
            className="w-full h-full object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-background"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black mb-6 tracking-tighter text-white"
          >
            Get In <span className="text-accent">Touch</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl font-bold text-white max-w-2xl mx-auto backdrop-blur-md bg-black/40 py-4 rounded-2xl px-8 border border-white/10"
          >
            We are here to help you upgrade your home. Reach out anytime!
          </motion.p>
        </div>
      </section>

      <div className="py-8 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-card p-8 rounded-xl shadow-md border border-border/20">
            <h2 className="text-3xl font-black mb-6 text-primary">Send Us a Message</h2>
            
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-accent text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <Mail className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p className="text-muted-foreground mb-8">
                  Thank you for reaching out. We've received your message and will get back to you shortly.
                </p>
                <button
                  onClick={handleReset}
                  className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-bold hover:bg-accent hover:text-primary transition-colors"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-bold mb-2 text-sm uppercase tracking-wider">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full bg-input-background px-4 py-3 rounded-lg border border-border focus:border-accent outline-none transition-colors font-medium"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-bold mb-2 text-sm uppercase tracking-wider">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 0703 380 1409"
                      className="w-full bg-input-background px-4 py-3 rounded-lg border border-border focus:border-accent outline-none transition-colors font-medium"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-bold mb-2 text-sm uppercase tracking-wider">Email Address (Optional)</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full bg-input-background px-4 py-3 rounded-lg border border-border focus:border-accent outline-none transition-colors font-medium"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-2 text-sm uppercase tracking-wider">Your Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can we help you upgrade your kitchen?"
                    className="w-full bg-input-background px-4 py-3 rounded-lg border border-border focus:border-accent outline-none transition-colors font-medium"
                    rows={5}
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-4 rounded-lg font-bold hover:bg-accent hover:text-primary transition-all uppercase tracking-widest ${
                    isSubmitting ? "opacity-70 cursor-not-allowed" : "hover:shadow-md"
                  }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </div>
                  ) : (
                    "Send Message"
                  )}
                </button>
                <p className="text-sm text-center text-muted-foreground mt-4 font-medium">
                  Prefer direct chat? <a href="https://wa.me/2347033801409" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-bold">WhatsApp us here</a>
                </p>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-md border border-border/20">
              <h2 className="text-2xl font-black mb-6 text-primary">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="p-4 bg-accent/10 text-accent rounded-xl group-hover:bg-accent group-hover:text-primary transition-colors">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1 uppercase tracking-wider text-sm">Location</h3>
                    <p className="text-muted-foreground font-medium">
                      Block MP Shop 18, Ebute Ero Market<br/>
                      Lagos Island, Lagos
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="p-4 bg-accent/10 text-accent rounded-xl group-hover:bg-accent group-hover:text-primary transition-colors">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1 uppercase tracking-wider text-sm">Phone</h3>
                    <p className="text-muted-foreground font-medium">0703 380 1409</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="p-4 bg-accent/10 text-accent rounded-xl group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                    <WhatsAppIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1 uppercase tracking-wider text-sm">WhatsApp</h3>
                    <a
                      href="https://wa.me/2347033801409"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline font-bold"
                    >
                      Chat with us
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md border border-border/20">
              <h3 className="font-black text-xl mb-6 text-primary">Business Hours</h3>
              <div className="space-y-3 text-muted-foreground font-medium">
                <div className="flex justify-between items-center p-2 rounded hover:bg-muted transition-colors">
                  <span>Monday - Friday</span>
                  <span className="font-bold text-primary">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between items-center p-2 rounded hover:bg-muted transition-colors">
                  <span>Saturday</span>
                  <span className="font-bold text-primary">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between items-center p-2 rounded hover:bg-muted transition-colors">
                  <span>Sunday</span>
                  <span className="font-bold text-primary">Closed</span>
                </div>
              </div>
            </div>

            <div className="bg-accent text-primary p-8 rounded-xl shadow-md text-center">
              <h3 className="font-black text-2xl mb-2">Need it fast?</h3>
              <p className="mb-6 font-medium">DM us directly for instant service and wholesale inquiries</p>
              <a
                href="https://wa.me/2347033801409?text=Hi%20NANASIS%2C%20I%27d%20like%20to%20make%20an%20inquiry%21"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-bold hover:scale-105 transition-transform uppercase tracking-widest text-sm w-full justify-center"
              >
                <WhatsAppIcon className="w-5 h-5" />
                WhatsApp Us Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
