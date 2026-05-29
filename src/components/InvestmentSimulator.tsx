import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { portfolioSlices } from "../data/mockData";

export default function InvestmentSimulator() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [capital, setCapital] = useState(5);
  const [horizon, setHorizon] = useState(10);
  const [risk, setRisk] = useState(50);

  const baseReturn = 4 + (risk / 100) * 6;
  const projectedValue = capital * Math.pow(1 + baseReturn / 100, horizon);
  const gain = projectedValue - capital;
  const circumference = 2 * Math.PI * 80;
  let offset = 0;

  return (
    <section id="simulateur" ref={ref} className="py-24 sm:py-32 bg-gradient-to-b from-[#F5F7FA] to-white relative overflow-hidden">
      <div className="absolute top-20 right-0 w-72 h-72 bg-[#2E7D32]/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-[#2E7D32] text-sm font-semibold uppercase tracking-widest">
            Outil interactif
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-[#002D62]">
            Simulateur d investissement
          </h2>
          <p className="mt-4 text-[#333333]/70">
            Projetez la croissance de votre patrimoine post-cession en temps reel.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid lg:grid-cols-2 gap-8 lg:gap-12"
        >
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-gray-100 shadow-xl">
            <div className="space-y-8">
              <div>
                <div className="flex justify-between mb-3">
                  <label className="text-sm font-medium text-[#002D62]">
                    Capital initial (M€)
                  </label>
                  <span className="text-lg font-bold text-[#2E7D32]">{capital} M€</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={50}
                  value={capital}
                  onChange={(e) => setCapital(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-[#2E7D32]"
                />
              </div>

              <div>
                <div className="flex justify-between mb-3">
                  <label className="text-sm font-medium text-[#002D62]">
                    Horizon (annees)
                  </label>
                  <span className="text-lg font-bold text-[#2E7D32]">{horizon} ans</span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={25}
                  value={horizon}
                  onChange={(e) => setHorizon(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-[#2E7D32]"
                />
              </div>

              <div>
                <div className="flex justify-between mb-3">
                  <label className="text-sm font-medium text-[#002D62]">
                    Profil de risque
                  </label>
                  <span className="text-lg font-bold text-[#2E7D32]">
                    {risk < 33 ? "Prudent" : risk < 66 ? "Equilibre" : "Dynamique"}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={risk}
                  onChange={(e) => setRisk(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-[#2E7D32]"
                />
              </div>
            </div>

            <div className="mt-10 p-6 rounded-2xl bg-[#002D62] text-white">
              <p className="text-white/60 text-sm">Valeur projetee</p>
              <motion.p
                key={projectedValue}
                initial={{ scale: 0.9, opacity: 0.5 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-4xl sm:text-5xl font-bold mt-1"
              >
                {projectedValue.toFixed(1)} M€
              </motion.p>
              <p className="text-[#4CAF50] text-sm mt-2">
                + {gain.toFixed(1)} M€ de plus-value ({baseReturn.toFixed(1)}% / an)
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-gray-100 shadow-xl flex flex-col items-center justify-center">
            <h3 className="text-lg font-semibold text-[#002D62] mb-6 self-start">
              Repartition recommandee
            </h3>

            <div className="relative w-48 h-48 sm:w-56 sm:h-56">
              <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
                {portfolioSlices.map((slice, i) => {
                  const dash = (slice.percent / 100) * circumference;
                  const currentOffset = offset;
                  offset += dash;
                  return (
                    <motion.circle
                      key={slice.label}
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke={slice.color}
                      strokeWidth="28"
                      strokeDasharray={`${dash} ${circumference}`}
                      strokeDashoffset={-currentOffset}
                      initial={{ strokeDasharray: `0 ${circumference}` }}
                      animate={
                        isInView
                          ? { strokeDasharray: `${dash} ${circumference}` }
                          : {}
                      }
                      transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-[#002D62]">{baseReturn.toFixed(1)}%</span>
                <span className="text-xs text-[#333333]/60">rendement cible</span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 w-full">
              {portfolioSlices.map((slice) => (
                <div key={slice.label} className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: slice.color }}
                  />
                  <span className="text-xs text-[#333333]/80 truncate">{slice.label}</span>
                  <span className="text-xs font-semibold text-[#002D62] ml-auto">
                    {slice.percent}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
