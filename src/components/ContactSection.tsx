import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" ref={ref} className="py-24 sm:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#2E7D32] text-sm font-semibold uppercase tracking-widest">
              Contact
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-[#002D62] leading-tight">
              Prenons rendez-vous pour
              <br />
              discuter de votre patrimoine
            </h2>
            <p className="mt-6 text-[#333333]/70 text-lg leading-relaxed">
              Premier entretien confidentiel et sans engagement. Nos conseillers
              specialises exit founders vous repondent sous 24h.
            </p>

            <div className="mt-10 space-y-5">
              {[
                { label: "Telephone", value: "+33 1 84 00 00 00" },
                { label: "Email", value: "contact@meridian-legacy.fr" },
                { label: "Bureaux", value: "Paris · Geneve · Luxembourg" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#002D62]/5 flex items-center justify-center shrink-0">
                    <div className="w-2 h-2 rounded-full bg-[#2E7D32]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#333333]/50 uppercase tracking-wider">
                      {item.label}
                    </p>
                    <p className="text-[#002D62] font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="p-6 sm:p-8 rounded-3xl bg-[#F5F7FA] border border-gray-100 shadow-lg"
          >
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-[#002D62] mb-2">
                    Prenom
                  </label>
                  <input
                    type="text"
                    placeholder="Jean"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-[#2E7D32] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#002D62] mb-2">
                    Nom
                  </label>
                  <input
                    type="text"
                    placeholder="Dupont"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-[#2E7D32] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#002D62] mb-2">
                  Email professionnel
                </label>
                <input
                  type="email"
                  placeholder="jean.dupont@entreprise.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-[#2E7D32] transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#002D62] mb-2">
                  Montant estime de la cession
                </label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-[#2E7D32] transition-colors text-[#333333]">
                  <option>Moins de 5 M€</option>
                  <option>5 à 20 M€</option>
                  <option>20 à 50 M€</option>
                  <option>Plus de 50 M€</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#002D62] mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Decrivez brièvement votre situation..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-[#2E7D32] transition-colors resize-none"
                />
              </div>

              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" className="mt-1 accent-[#2E7D32]" />
                <span className="text-xs text-[#333333]/60 leading-relaxed">
                  J accepte que mes donnees soient traitees conformement au RGPD
                  pour etre recontacte par Meridian Legacy.
                </span>
              </label>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-[#2E7D32] text-white font-semibold rounded-xl hover:bg-[#256b29] transition-colors shadow-lg shadow-[#2E7D32]/20"
              >
                Envoyer ma demande
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
