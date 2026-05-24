"use client";

import { motion } from "framer-motion";
import {
  Cpu,
  Download,
  Shield,
  ServerCrash
} from "lucide-react";

type Props = {
  app: {
    title: string;
    description: string;
    tags: string[];
    version: string;
    size: string;
  };
};

export default function AppCard({ app }: Props) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="glass glass-hover relative overflow-hidden rounded-3xl p-8"
    >
      <div className="absolute right-[-40px] top-[-40px] h-[120px] w-[120px] rounded-full bg-cyan/10 blur-3xl" />

      <div className="flex items-start justify-between gap-6">
        <div>
          <div className="mb-6 inline-flex rounded-2xl border border-cyan/20 bg-cyan/10 p-4">
            <Cpu className="text-cyan" size={28} />
          </div>

          <h3 className="text-2xl font-semibold">
            {app.title}
          </h3>

          <p className="mt-4 max-w-xl leading-relaxed text-white/60">
            {app.description}
          </p>
        </div>

        <div className="hidden rounded-2xl border border-white/10 bg-black/20 p-4 lg:block">
          <Shield className="text-cyan" />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {app.tags.map((tag) => (
          <div
            key={tag}
            className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs text-white/60"
          >
            {tag}
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-8">
          <div>
            <p className="font-mono text-xs text-white/40">
              VERSION
            </p>

            <p className="mt-1 text-sm">
              {app.version}
            </p>
          </div>

          <div>
            <p className="font-mono text-xs text-white/40">
              PACKAGE
            </p>

            <p className="mt-1 text-sm">
              {app.size}
            </p>
          </div>
        </div>

        <button className="glass glass-hover inline-flex items-center justify-center gap-3 rounded-2xl px-6 py-4 text-sm font-semibold tracking-[0.2em] text-cyan">
          <Download size={18} />
          DOWNLOAD
        </button>
      </div>

      <div className="mt-8 flex items-center gap-3 rounded-2xl border border-purple/20 bg-purple/10 px-5 py-4 text-sm text-white/70">
        <ServerCrash size={18} className="text-purple" />

        Decentralized synchronization layer enabled.
      </div>
    </motion.div>
  );
}