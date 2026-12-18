import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import {
  BTN_GHOST,
  BTN_PRIMARY,
  CONTAINER,
  FloatCard,
} from "./sectionPrimitives";

export function FutureSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#020B1C] via-[#072145] to-[#0B2D5C]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(65% 55% at 60% 70%, rgba(0,217,255,0.26) 0%, rgba(22,139,255,0.16) 45%, transparent 78%)",
        }}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 340"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 w-full opacity-55 sm:h-72"
      >
        <path
          d="M0 340V250H110V215H155V250H235V185H285V250H360V210H415V155H465V250H575V195H625V120H655V250H705V200H716V90L720 18L724 90V200H735V250H790V140H835V250H920V180H975V250H1070V165H1120V250H1210V200H1265V250H1340V220H1440V340Z"
          fill="#020B1C"
          fillOpacity="0.88"
        />
        <line
          x1="0"
          y1="252"
          x2="1440"
          y2="252"
          stroke="#78EEFF"
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />
      </svg>

      <div
        className={`${CONTAINER} relative z-10 grid gap-14 py-28 lg:grid-cols-12 lg:items-center lg:py-44`}
      >
        <div className="lg:col-span-7">
          <h2 className="font-display text-[clamp(3rem,8vw,7rem)] font-medium leading-[0.98] tracking-[-0.045em] text-[#F7FAFF]">
            Take your next financial step with confidence.
          </h2>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-[#D2E2F5]">
            Create your private DebZero account to submit a confidential
            advisory request, follow every stage of your case, and move steadily
            toward a calmer financial horizon.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/register" className={BTN_PRIMARY}>
              Start your journey
            </Link>
            <Link href="/contact" className={BTN_GHOST}>
              Speak with our UAE desk
            </Link>
          </div>
        </div>

        {/* Translucent phone outline with floating card */}
        <div
          className="relative mx-auto hidden h-[30rem] w-[19rem] rounded-[2.5rem] border-2 border-white/25 bg-white/[0.04] backdrop-blur-sm lg:col-span-5 lg:block"
          aria-hidden="true"
        >
          <div className="flex h-full flex-col items-center justify-center text-center">
            <p className="text-sm text-[#D2E2F5]">Advisory request</p>
            <p className="mt-1 font-display text-5xl font-medium tracking-[-0.04em] text-[#F7FAFF]">
              Stage 2
            </p>
            <span className="mt-4 rounded-full bg-white px-5 py-2 text-sm font-medium text-[#07162D]">
              Case overview
            </span>
          </div>
          <FloatCard className="absolute -bottom-5 left-4 right-4 flex items-center gap-3 p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#168BFF] text-white">
              <CheckCircle2 className="h-5 w-5" />
            </span>
            <span className="text-left">
              <span className="block text-sm font-medium">
                Documentation checklist
              </span>
              <span className="block text-xs text-[#5B6B80]">
                Illustrative view
              </span>
            </span>
          </FloatCard>
        </div>
      </div>
    </section>
  );
}
