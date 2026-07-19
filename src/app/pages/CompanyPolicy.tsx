import React from "react";
import { motion } from "motion/react";
import { ShieldAlert, Scale, Truck, RotateCcw } from "lucide-react";

export function CompanyPolicy() {
  const policies = [
    {
      icon: Scale,
      title: "Fair Pricing Policy",
      content: "We import and sell original kitchen and household items at the absolute best price rate. No hidden charges or inflation. Whether you buy one item or buy in bulk, our pricing remains honest and direct."
    },
    {
      icon: Truck,
      title: "Shipping & Delivery Policy",
      content: "We offer secure, fast delivery options across Nigeria. Standard Lagos deliveries are typically completed in 1-3 business days, while nationwide deliveries take 3-7 business days. Delivery costs vary by destination."
    },
    {
      icon: RotateCcw,
      title: "Return & Refund Policy",
      content: "Since we deal in highly authentic, verified kitchenware, products are fully tested before dispatch. However, if you receive a damaged or incorrect item, please notify us within 24 hours of receipt to request an exchange."
    },
    {
      icon: ShieldAlert,
      title: "Privacy & Sourcing Integrity",
      content: "Your data is completely confidential. We only use customer phone numbers and locations for order dispatching. Furthermore, we maintain complete transparency in our global product sourcing pipelines."
    }
  ];

  return (
    <div className="min-h-screen py-16 px-4 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center justify-center p-3 bg-accent/10 text-accent rounded-2xl mb-4"
        >
          <Scale className="w-8 h-8" />
        </motion.div>
        <h1 className="text-4xl md:text-5xl font-black text-primary uppercase tracking-wider mb-4">
          Company Policies
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto font-medium">
          Clear, legal guidelines ensuring an honest, reliable experience for both consumers and businesses.
        </p>
      </div>

      <div className="space-y-8 mb-16">
        {policies.map((policy, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-8 rounded-2xl border border-border/30 shadow-sm flex flex-col md:flex-row gap-6 items-start"
          >
            <div className="p-4 bg-accent/5 text-accent rounded-xl flex-shrink-0">
              <policy.icon className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-primary mb-3">{policy.title}</h3>
              <p className="text-muted-foreground font-medium leading-relaxed">
                {policy.content}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
