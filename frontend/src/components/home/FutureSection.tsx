import Link from "next/link";
import { BTN_PRIMARY, CONTAINER } from "./sectionPrimitives";
import { Reveal, RevealWords } from "./ScrollFx";

export function FutureSection() {
  return (
      <section className="relative isolate flex min-h-[min(42rem,82svh)] items-center overflow-hidden bg-[#020B1C] py-24 lg:py-32">
        <style>{`
        @keyframes fs-breathe {
          0%, 100% { opacity: 0.8; }
          50%      { opacity: 1; }
        }
        .fs-breathe { animation: fs-breathe 7s ease-in-out infinite; }
        @keyframes fs-dot {
          0%   { transform: scale(1);   opacity: 0.6; }
          100% { transform: scale(2.6); opacity: 0; }
        }
        .fs-dot { animation: fs-dot 2.4s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .fs-breathe, .fs-dot { animation: none; }
        }
      `}</style>

        {/* Preserved glowing horizon curve rising from the bottom */}
        <div
          aria-hidden="true"
          className="fs-breathe pointer-events-none absolute left-1/2 top-[60%] -z-10 aspect-square w-[170%] max-w-[2400px] -translate-x-1/2 rounded-full border-t border-[#78EEFF]/45 bg-[#020B1C]"
          style={{
            backgroundImage:
            "radial-gradient(50% 30% at 50% 0%, rgba(0,217,255,0.28), rgba(139,92,246,0.14) 55%, transparent 75%)",
            boxShadow:
              "0 -30px 140px -20px rgba(0,217,255,0.28), inset 0 40px 120px -40px rgba(120,238,255,0.18)",
          }}
        />

        {/* Preserved oversized ghost wordmark */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 translate-y-[26%] select-none bg-gradient-to-b from-[#F7FAFF]/15 via-[#78EEFF]/5 to-transparent bg-clip-text text-center font-display text-[clamp(6rem,21vw,19rem)] font-medium leading-none tracking-[-0.06em] text-transparent"
        >
          DebZero
        </span>

        <div className={`${CONTAINER} w-full`}>
          <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
            <Reveal>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#64BEFF]/20 bg-[#64BEFF]/[0.05] px-4 py-1.5 text-[13px] text-[#D2E2F5] backdrop-blur-sm">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="fs-dot absolute inset-0 rounded-full bg-[#00D9FF]" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-[#00D9FF]" />
                </span>
                Private and confidential
              </span>
            </Reveal>

            <RevealWords
              text="Take your next financial step with confidence."
              delay={120}
              accentFrom={5}
              accentClassName="bg-gradient-to-r from-[#78EEFF] to-[#00D9FF] bg-clip-text text-transparent"
              className="mt-8 font-display text-[clamp(2.5rem,6.5vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.05em] text-[#F7FAFF]"
            />

                <Reveal delay={550}>
                  <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-[#A7B8CC]">
                    Start with a confidential free assessment — no sign-in required —
                    and explore realistic options tailored to your UAE commitments.
                  </p>
                </Reveal>

                      <Reveal delay={680}>
                        <div className="mt-9">
                          <Link href="/free-assessment" className={BTN_PRIMARY}>
                            Get My Free Assessment
                          </Link>
                        </div>
                      </Reveal>
                  </div>
                </div>
              </section>
              );
}