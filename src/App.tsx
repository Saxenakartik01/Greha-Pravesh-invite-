import { useEffect, useRef, useState } from "react";
import Butterflies from "./components/Butterflies";
import { DamaskBackdrop } from "./components/Ornaments";
import PhoneShell from "./components/PhoneShell";
import { Cover, HeroShrine, SCREENS, ShubhShagun } from "./components/Screens";
import cornerRoseAvif from "./assets/images/corner-rose.avif";
import cornerRoseWebp from "./assets/images/corner-rose.webp";
import cornerRose from "./assets/images/corner-rose.jpg";

const ROSE_MASK =
  "radial-gradient(115% 115% at 30% 70%, #000 60%, rgba(0,0,0,0) 100%)";

export default function App() {
  const [opening, setOpening] = useState(false);
  const [opened, setOpened] = useState(false);
  const [shagunScratched, setShagunScratched] = useState(false);
  const [shagunLocked, setShagunLocked] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  // Lock scroll on intro until opened, and lock on scratch card page once reached until scratched
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const locked = !opened || (shagunLocked && !shagunScratched);
    if (locked) {
      html.style.overflow = "hidden";
      body.style.overflow = "hidden";
    } else {
      html.style.overflow = "";
      body.style.overflow = "";
    }
    return () => {
      html.style.overflow = "";
      body.style.overflow = "";
    };
  }, [opened, shagunLocked, shagunScratched]);

  useEffect(() => {
    if (!opened || shagunScratched || shagunLocked) return;

    const onScroll = () => {
      const el = document.getElementById("phone-shagun");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= 12) {
        el.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" });
        setShagunLocked(true);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [opened, shagunScratched, shagunLocked]);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
  };

  const heroScreen = SCREENS[1];
  const restScreens = SCREENS.slice(2);

  return (
    <div
      className={`relative isolate overflow-x-clip bg-[#f2e9d7] ${
        opened ? "min-h-stable" : "h-stable overflow-hidden"
      }`}
    >
      <div className="hidden sm:block">
        <DamaskBackdrop />
        {/* corner bouquets (desktop backdrop) */}
        <picture className="contents">
          <source srcSet={cornerRoseAvif} type="image/avif" />
          <source srcSet={cornerRoseWebp} type="image/webp" />
          <img
            src={cornerRose}
            alt=""
            width={1100}
            height={1100}
            loading="lazy"
            decoding="async"
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 -left-10 w-[clamp(190px,25vw,360px)] mix-blend-darken"
            style={{ maskImage: ROSE_MASK, WebkitMaskImage: ROSE_MASK }}
          />
        </picture>
        <picture className="contents">
          <source srcSet={cornerRoseAvif} type="image/avif" />
          <source srcSet={cornerRoseWebp} type="image/webp" />
          <img
            src={cornerRose}
            alt=""
            width={1100}
            height={1100}
            loading="lazy"
            decoding="async"
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 -right-10 w-[clamp(190px,25vw,360px)] -scale-x-100 mix-blend-darken"
            style={{ maskImage: ROSE_MASK, WebkitMaskImage: ROSE_MASK }}
          />
        </picture>
      </div>

      <main
        ref={mainRef}
        className="relative mx-auto flex w-full flex-col sm:max-w-[460px] sm:shadow-[0_0_40px_rgba(70,42,14,.25)]"
      >
        <Butterflies active={shagunLocked || shagunScratched} containerRef={mainRef} />
        {/* Hero page in back (Ganesha shrine + realistic diya flames), Intro page on top */}
        <div className="relative aspect-[9/16] w-full overflow-hidden">
          <div
            className={`h-full w-full transition-[opacity,transform] duration-[1800ms] ease-out will-change-transform ${
              opened ? "scale-100 opacity-100" : "scale-[1.03] opacity-85"
            }`}
          >
            <PhoneShell key={heroScreen.id} id={heroScreen.id} index={0}>
              <HeroShrine />
            </PhoneShell>
          </div>

          <div
            aria-hidden={opened}
            className={`fixed inset-0 z-20 mx-auto w-full sm:max-w-[460px] transition-opacity duration-[1800ms] ease-out ${
              opened ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
          >
            <article id="phone-1" className="ph relative flex h-full w-full flex-col bg-transparent">
              <Cover
                opening={opening}
                onOpen={handleOpen}
                onFinish={() => setOpened(true)}
              />
            </article>
          </div>
        </div>

        {restScreens.map((screen, i) => (
          <PhoneShell
            key={screen.id}
            id={screen.id}
            index={i + 1}
            style={{
              zIndex: i + 1,
              marginTop: "-68px",
              maskImage: "linear-gradient(to bottom, transparent 0%, #000 68px)",
              WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 68px)",
            }}
          >
            {screen.id === "phone-shagun" ? (
              <ShubhShagun onScratched={() => setShagunScratched(true)} />
            ) : (
              screen.node
            )}
          </PhoneShell>
        ))}
      </main>
    </div>
  );
}
