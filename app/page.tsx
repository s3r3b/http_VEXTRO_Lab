import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import BackgroundGrid from "@/components/background-grid";
import AppCard from "@/components/app-card";
import Mission from "@/components/mission";
import Sideloading from "@/components/sideloading";
import SectionTitle from "@/components/section-title";

import { apps } from "@/lib/data";

export default function HomePage() {
  const flagship = apps[0];

  return (
    <main className="relative min-h-screen overflow-hidden">
      <BackgroundGrid />

      <Navbar />

      <Hero />

      <section
        id="apps"
        className="section-spacing relative px-6"
      >
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="APPLICATION CATALOG"
            title="Operational Deployment Packages"
          />

          <div className="grid gap-8">
            <AppCard app={flagship} />
          </div>
        </div>
      </section>

      <Mission />

      <Sideloading
        md5={flagship.checksum.md5}
        sha256={flagship.checksum.sha256}
      />
    </main>
  );
}