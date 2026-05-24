"use client";

import { motion } from "framer-motion";

export default function Mission() {
  return (
    <section
      id="mission"
      className="section-spacing relative px-6"
    >
      <div className="mx-auto max-w-5xl">
        <div className="glass rounded-[2rem] p-10 md:p-14">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-mono text-sm tracking-[0.3em] text-cyan">
              MISSION
            </p>

            <h2 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
              Bypass Big Tech.
              <br />
              Restore Local Sovereignty.
            </h2>

            <p className="mt-10 max-w-3xl text-lg leading-relaxed text-white/60">
              VEXTRO LAB develops isolated communication and synchronization
              systems designed to operate independently from centralized cloud
              providers. Every protocol is engineered around offline resilience,
              encrypted peer discovery and deterministic data ownership.
            </p>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="font-mono text-xs text-cyan">
                  ZERO TRUST
                </p>

                <p className="mt-3 text-white/70">
                  Device-level verification and encrypted transport.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="font-mono text-xs text-cyan">
                  OFFLINE CORE
                </p>

                <p className="mt-3 text-white/70">
                  Critical workflows survive disconnected environments.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="font-mono text-xs text-cyan">
                  P2P NETWORKING
                </p>

                <p className="mt-3 text-white/70">
                  Direct node-to-node communication without cloud dependency.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}