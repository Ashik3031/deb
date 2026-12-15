import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CinematicHero } from "@/components/home/CinematicHero";
import { HomeSections } from "@/components/home/HomeSections";

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <CinematicHero />
        <HomeSections />
      </main>
      <SiteFooter />
    </div>
  );
}
