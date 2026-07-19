import React from "react";
import { motion } from "motion/react";
import { ShieldCheck, Award, FileText, CheckCircle } from "lucide-react";

export function Certifications() {
  const certifications = [
    {
      title: "CAC Registration",
      issuer: "Corporate Affairs Commission, Nigeria",
      description: "NANASIS International Ventures Limited is fully registered under the laws of the Federal Republic of Nigeria to engage in import, export, and trading activities.",
      status: "Active & Valid"
    },
    {
      title: "Import & Export License",
      issuer: "Nigeria Customs Service",
      description: "Authorized for direct global sourcing and importation of premium household, kitchenware, and lifestyle products.",
      status: "Certified"
    },
    {
      title: "SONCAP Certification",
      issuer: "Standards Organisation of Nigeria",
      description: "Compliance certification confirming that all imported household and kitchenwares meet required Nigerian industrial quality standards.",
      status: "Compliant"
    },
    {
      title: "Women-Owned Business Recognition",
      issuer: "NANASIS Foundation",
      description: "Recognized as a female-founded enterprise promoting community empowerment and local retail commerce.",
      status: "Proudly Women-Led"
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
          <Award className="w-8 h-8" />
        </motion.div>
        <h1 className="text-4xl md:text-5xl font-black text-primary uppercase tracking-wider mb-4">
          Our Certifications
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto font-medium">
          Verified details proving our commitment to safety, compliance, and legal integrity.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {certifications.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-8 rounded-2xl border border-border/30 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-black text-primary">{cert.title}</h3>
                <CheckCircle className="text-[#25D366] w-6 h-6 flex-shrink-0" />
              </div>
              <p className="text-xs text-accent font-bold uppercase tracking-wider mb-4 bg-accent/5 px-2 py-1 rounded inline-block">
                {cert.issuer}
              </p>
              <p className="text-muted-foreground font-medium leading-relaxed mb-6">
                {cert.description}
              </p>
            </div>
            <div className="border-t border-border/10 pt-4 flex justify-between items-center text-sm font-bold">
              <span className="text-muted-foreground">Status:</span>
              <span className="text-primary">{cert.status}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-muted p-8 rounded-2xl border border-border/20 text-center">
        <h3 className="font-black text-xl mb-3 text-primary">Need Verification Documents?</h3>
        <p className="text-muted-foreground max-w-lg mx-auto font-medium mb-6">
          For business partners, wholesale customers, and government agencies requiring physical copies of our business licenses and SONCAP certificates, please contact our administrative desk.
        </p>
        <button
          onClick={() => {
            const message = encodeURIComponent("Hi NANASIS, I would like to request business certification documents.");
            window.open(`https://wa.me/2347033801409?text=${message}`, "_blank");
          }}
          className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#128C7E] transition-colors"
        >
          <ShieldCheck className="w-5 h-5" />
          Request Documentation
        </button>
      </div>
    </div>
  );
}
