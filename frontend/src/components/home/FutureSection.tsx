import Link from "next/link";
import {
  BTN_GHOST,
  BTN_PRIMARY,
  CONTAINER,
  HAIR,
  PANEL_BG,
} from "./sectionPrimitives";
import { Reveal } from "./ScrollFx";

export function FutureSection() {
  return (
    <section className="bg-[#020B1C] py-20 lg:py-28">
      <div className={CONTAINER}>
        <Reveal>
          <div
            className={`relative overflow-hidden rounded-[32px] border ${HAIR} px-6 py-20 text-center shadow-[inset_0_1px_0_rgba(247,250,255,0.08)] sm:px-12 lg:py-28`}
            style={PANEL_BG}
          >
            {/* single soft glow rising from the bottom edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(60% 55% at 50% 110%, rgba(0,217,255,0.28), transparent 70%)",
              }}
            />

            <div className="relative mx-auto flex max-w-3xl flex-col items-center">
              <h2 className="font-display text-[clamp(2.25rem,5.5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.045em] text-[#F7FAFF]">
                Take your next financial step with confidence.
              </h2>

              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-[#D2E2F5]">
                Create your private DebZero account to submit a confidential
                advisory request and follow every stage of your case.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/register" className={BTN_PRIMARY}>
                  Start your journey
                </Link>
                <Link href="/contact" className={BTN_GHOST}>
                  Speak with our UAE desk
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}