"use client";

import { ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-0 left-0 z-50 w-full px-4 py-4"
    >
      <nav className="glass mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-cyan/20 bg-cyan/10 p-2">
            <ShieldCheck className="text-cyan" size={18} />
          </div>

          <div>
            <p className="text-sm font-medium tracking-[0.3em] text-cyan">
              VEXTRO LAB
            </p>

            <p className="font-mono text-xs text-white/40">
              ZERO TRUST NETWORKS
            </p>
          </div>
        </div>

        <div className="hidden gap-8 text-sm text-white/60 md:flex">
          <a href="#apps" className="transition hover:text-cyan">
            Applications
          </a>

          <a href="#mission" className="transition hover:text-cyan">
            Mission
          </a>

          <a href="#security" className="transition hover:text-cyan">
            Security
          </a>
        </div>
      </nav>
    </motion.header>
  );
}