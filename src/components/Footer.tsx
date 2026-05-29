import { motion } from "framer-motion";

const footerLinks = {
  services: ["Structuration", "Allocation", "Transmission", "Gouvernance"],
  ressources: ["Articles", "Etudes de cas", "Simulateur", "Webinaires"],
  legal: ["Mentions legales", "Politique RGPD", "Cookies", "CGU"],
};

const socials = [
  { name: "LinkedIn", href: "#" },
  { name: "Twitter", href: "#" },
  { name: "YouTube", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-[#001a3d] text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2E7D32] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2E7D32] to-[#00AEEF] flex items-center justify-center">
                <span className="text-white font-bold">ML</span>
              </div>
              <div>
                <span className="font-semibold text-lg block">Meridian Legacy</span>
                <span className="text-white/50 text-xs uppercase tracking-widest">
                  Family Office
                </span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
              Family office independant dedie aux entrepreneurs fondateurs en phase
              de cession et de structuration patrimoniale post-exit.
            </p>

            <div className="flex gap-3 mt-6">
              {socials.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-[#2E7D32] hover:text-white transition-colors text-xs font-bold"
                >
                  {social.name.charAt(0)}
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 4 }}
                      className="text-white/70 text-sm hover:text-[#4CAF50] transition-colors inline-block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs text-center sm:text-left">
            © 2026 Meridian Legacy Partners. Tous droits reserves.
          </p>
          <p className="text-white/30 text-xs text-center sm:text-right">
            Demo visuelle · Aucune donnee collectee
          </p>
        </div>
      </div>
    </footer>
  );
}
