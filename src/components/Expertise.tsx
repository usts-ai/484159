import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Diagnostic patrimonial",
    desc: "Analyse complete de votre situation post-cession sous 48h.",
  },
  {
    num: "02",
    title: "Strategie sur mesure",
    desc: "Plan d allocation adapte a vos objectifs de vie et de transmission.",
  },
  {
    num: "03",
    title: "Mise en oeuvre",
    desc: "Structuration juridique, ouverture de comptes et deploiement des actifs.",
  },
  {
    num: "04",
    title: "Pilotage continu",
    desc: "Reporting trimestriel et ajustements proactifs de votre portefeuille.",
  },
];

export default function Expertise() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="expertise" ref={ref} className="py-24 sm:py-32 bg-[#F5F7FA] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#002D62]/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#2E7D32] text-sm font-semibold uppercase tracking-widest">
              Notre expertise
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#002D62] leading-tight">
              Specialists de la vie
              <br />
              apres la cession
            </h2>
            <p className="mt-6 text-[#333333]/80 text-lg leading-relaxed">
              Contrairement aux banques privees generalistes, nous comprenons les
              enjeux uniques des fondateurs : liquidites importantes, fiscalite de
              plus-value, reinvestissement et transmission.
            </p>

            <div className="mt-10 space-y-6">
              {steps.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="flex gap-5 group"
                >
                  <span className="text-3xl font-bold text-[#002D62]/20 group-hover:text-[#2E7D32] transition-colors">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="font-semibold text-[#002D62] text-lg">{step.title}</h3>
                    <p className="text-[#333333]/70 mt-1">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&q=80"
                alt=""
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#002D62]/60 to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -bottom-8 -left-4 sm:-left-8 bg-white rounded-2xl p-6 shadow-xl border border-gray-100 max-w-[280px]"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#2E7D32]/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-[#2E7D32]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="font-semibold text-[#002D62]">100% independant</span>
              </div>
              <p className="text-[#333333]/70 text-sm">
                Aucun conflit d interets. Nous selectionnons les meilleurs partenaires pour vous.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
