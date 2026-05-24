"use client";

import { motion } from "framer-motion";
import { LockKeyhole, ShieldCheck } from "lucide-react";

type Props = {
  md5: string;
  sha256: string;
};

export default function Sideloading({
  md5,
  sha256
}: Props) {
  return (
    <section
      id="security"
      className="section-spacing relative px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="glass rounded-[2rem] p-10 md:p-14">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4">
              <div className="rounded-2xl border border-cyan/20 bg-cyan/10 p-4">
                <LockKeyhole className="text-cyan" />
              </div>

              <div>
                <p className="font-mono text-sm tracking-[0.3em] text-cyan">
                  SECURITY & SIDELOADING
                </p>

                <h2 className="mt-2 text-4xl font-bold">
                  Integrity Verification Protocol
                </h2>
              </div>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-black/20 p-8">
                <p className="font-mono text-sm text-cyan">
                  INSTALLATION FLOW
                </p>

                <ol className="mt-8 space-y-5 text-white/70">
                  <li>
                    01 — Download application package from official node.
                  </li>

                  <li>
                    02 — Compare SHA256 checksum with local hash output.
                  </li>

                  <li>
                    03 — Execute binary inside isolated environment.
                  </li>

                  <li>
                    04 — Enable local peer discovery and encrypted sync.
                  </li>
                </ol>
              </div>

              <div className="rounded-3xl border border-white/10 bg-black/20 p-8">
                <div className="mb-8 flex items-center gap-3">
                  <ShieldCheck className="text-cyan" />

                  <p className="font-mono text-sm text-cyan">
                    CHECKSUMS
                  </p>
                </div>

                <div className="space-y-6">
                  <div>
                    <p className="mb-2 text-xs tracking-[0.2em] text-white/40">
                      MD5
                    </p>

                    <div className="overflow-auto rounded-2xl border border-white/10 bg-white/[0.03] p-4 font-mono text-xs text-white/70">
                      {md5}
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 text-xs tracking-[0.2em] text-white/40">
                      SHA256
                    </p>

                    <div className="overflow-auto rounded-2xl border border-white/10 bg-white/[0.03] p-4 font-mono text-xs text-white/70">
                      {sha256}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}