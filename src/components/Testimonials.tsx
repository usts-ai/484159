import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { testimonials } from "../data/mockData";

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  return (
    <section id="temoignages" ref={ref} className="py-24 sm:py-32 bg-[#002D62] relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover opacity-10"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-[#4CAF50] text-sm font-semibold uppercase tracking-widest">
            Temoignages
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-white">
            Ils nous font confiance
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <svg className="w-12 h-12 text-[#2E7D32] mx-auto mb-6 opacity-60" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.432.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-xl sm:text-2xl text-white/90 leading-relaxed font-light italic">
                {testimonials[active].quote}
              </p>
              <div className="mt-10 flex flex-col items-center">
                <img
                  src={testimonials[active].avatar}
                  alt=""
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#2E7D32]"
                />
                <p className="mt-4 text-white font-semibold">{testimonials[active].name}</p>
                <p className="text-white/60 text-sm">{testimonials[active].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-3 mt-10">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Temoignage ${i + 1}`}
                onClick={() => setActive(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === active ? "w-8 bg-[#2E7D32]" : "w-2 bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16 grid sm:grid-cols-3 gap-6"
        >
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              onClick={() => setActive(i)}
              className={`p-4 rounded-xl border text-left transition-all duration-300 ${
                i === active
                  ? "bg-white/10 border-[#2E7D32]"
                  : "bg-white/5 border-white/10 hover:border-white/30"
              }`}
            >
              <div className="flex items-center gap-3">
                <img src={t.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="text-white text-sm font-medium">{t.name}</p>
                  <p className="text-white/50 text-xs truncate">{t.role}</p>
                </div>
              </div>
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
