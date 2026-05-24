"use client";

import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <div className="relative z-10 max-w-5xl text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6 font-mono text-sm tracking-[0.4em] text-cyan"
        >
          OFFLINE • P2P • ZERO TRUST
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="hero-gradient text-6xl font-black leading-none md:text-8xl"
        >
          VEXTRO LAB
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/60"
        >
          Elite privacy-first ecosystem engineered for decentralized,
          air-gapped and peer-driven environments.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-14"
        >
          <a
            href="#apps"
            className="glass glass-hover inline-flex animate-float items-center gap-3 rounded-2xl px-8 py-5 text-sm font-semibold tracking-[0.2em] text-cyan shadow-glow"
          >
            ACCESS DOWNLOAD HUB
            <ArrowDownRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}