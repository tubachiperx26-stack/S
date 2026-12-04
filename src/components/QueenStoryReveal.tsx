import {motion} from 'motion/react';
import {Music2, RotateCcw, VolumeX} from 'lucide-react';
import {useState} from 'react';
import {InkRevealText} from './InkRevealText';
import {KathgolapNotes} from './KathgolapNotes';
import {ProposalSection} from './ProposalSection';
import {
  FloralDividerSvg,
  KathgolapFlowerSvg,
  LonelyIslandIllustrationSvg,
} from './RomanticSvgs';

interface QueenStoryRevealProps {
  onRestart: () => void;
  onCelebrate: () => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

const PORTRAIT_URL = 'https://i.postimg.cc/SQv7JT5T/IMG-20261204-WA0013.jpg';

export function QueenStoryReveal({
  onRestart,
  onCelebrate,
  isMusicPlaying,
  onToggleMusic,
}: QueenStoryRevealProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [tilt, setTilt] = useState({x: 0, y: 0});

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({x: -ny * 6, y: nx * 6});
  };

  const handleCardPointerLeave = () => {
    setTilt({x: 0, y: 0});
  };

  return (
    <motion.div
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      transition={{duration: 0.9, ease: [0.16, 1, 0.3, 1]}}
      className="relative min-h-screen bg-[#FDFBF7] text-[#1E1818]"
    >
      {/* Subtle warm editorial paper ambient gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(244,201,122,0.12),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(159,18,57,0.05),transparent_55%)]"
      />

      {/* Minimal 3-Zone Editorial Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#EAE0D6]/80 bg-[#FDFBF7]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          <a
            href="#tribute"
            className="shrink-0 whitespace-nowrap text-2xl font-semibold tracking-tight text-[#1E1818]"
            style={{fontFamily: 'var(--font-display)'}}
          >
            Queen
          </a>

          <nav
            aria-label="অধ্যায়সমূহ"
            className="hidden items-center gap-7 text-sm font-medium text-[#6B5E5B] md:flex"
            style={{fontFamily: 'var(--font-bangla)'}}
          >
            <a
              href="#tribute"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[#9F1239]"
            >
              নিবেদন
            </a>
            <a
              href="#kathgolap"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[#9F1239]"
            >
              কাঠগোলাপ
            </a>
            <a
              href="#garden"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[#9F1239]"
            >
              অনুভূতি
            </a>
            <a
              href="#proposal"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[#9F1239]"
            >
              অঙ্গীকার
            </a>
          </nav>

          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={isMusicPlaying}
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#DFD3C8] bg-[#FDFBF7] px-4 py-1.5 text-xs font-medium text-[#5E524F] transition-colors hover:border-[#9F1239]/40 hover:text-[#9F1239] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9F1239]"
            style={{fontFamily: 'var(--font-bangla)'}}
          >
            {isMusicPlaying ? (
              <>
                <Music2 className="h-3.5 w-3.5 text-[#9F1239]" />
                <span>সুর চলছে</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5" />
                <span>সুর চালু করুন</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="relative z-10">
        {/* Section 1: Opening Tribute with Word-by-Word Ink Reveal */}
        <section
          id="tribute"
          className="mx-auto max-w-4xl px-6 pb-12 pt-14 text-center sm:pb-16 sm:pt-20"
        >
          <motion.div
            initial={{opacity: 0, scale: 0.9}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 1, ease: [0.16, 1, 0.3, 1]}}
            className="mx-auto mb-6 flex justify-center"
          >
            <KathgolapFlowerSvg className="animate-float-slow h-24 w-24 sm:h-28 sm:w-28" />
          </motion.div>

          <motion.p
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.7, delay: 0.15}}
            className="text-xs tracking-[0.22em] text-[#8A756B] uppercase"
            style={{fontFamily: 'var(--font-display)'}}
          >
            For Her Majesty · Sohana
          </motion.p>

          <InkRevealText
            as="h1"
            delay={0.25}
            stagger={0.075}
            text="পৃথিবীর সবচেয়ে দামী মানুষ হচ্ছেন, আপনি, সবসময়ের জন্য।"
            className="mx-auto mt-5 max-w-3xl text-balance text-3xl leading-[1.6] font-semibold text-[#1E1818] sm:text-5xl sm:leading-[1.48]"
          />

          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{duration: 1, delay: 0.7}}
            className="mt-10 flex justify-center"
          >
            <FloralDividerSvg className="h-7 w-64 sm:w-80" />
          </motion.div>
        </section>

        {/* Section 2: Portrait & Kathgolap Confession (2-Column Balanced Editorial Split) */}
        <section id="kathgolap" className="mx-auto max-w-6xl px-6 py-8 sm:py-12">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Portrait Column */}
            <motion.div
              initial={{opacity: 0, x: -24}}
              whileInView={{opacity: 1, x: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.9, ease: [0.16, 1, 0.3, 1]}}
              className="flex flex-col lg:col-span-5"
            >
              <div
                onPointerMove={handleCardPointerMove}
                onPointerLeave={handleCardPointerLeave}
                style={{
                  transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="group relative flex-1 overflow-hidden rounded-2xl border border-[#E6D9CE] bg-[#F8F3EC] p-3.5 shadow-[0_22px_50px_-24px_rgba(62,40,35,0.18)]"
              >
                <div className="relative h-full min-h-[380px] w-full overflow-hidden rounded-xl bg-[#F3E9E2] sm:min-h-[460px]">
                  {!imgFailed ? (
                    <img
                      src={PORTRAIT_URL}
                      alt="সোহানা — আমার মহামান্য রাজরানী"
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full min-h-[380px] flex-col items-center justify-center bg-gradient-to-b from-[#FAF5EE] to-[#F2E5DC] p-8 text-center">
                      <KathgolapFlowerSvg className="h-28 w-28" />
                      <p
                        className="mt-4 text-xl font-medium text-[#5C4E4B]"
                        style={{fontFamily: 'var(--font-bangla)'}}
                      >
                        রাজরানী সোহানা
                      </p>
                    </div>
                  )}

                  {/* Subtle warm vignette & caption overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1818]/55 via-transparent to-transparent"
                  />

                  <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-end justify-between text-[#FDFBF7]">
                    <div>
                      <p
                        className="text-xs tracking-[0.2em] text-[#FDE68A] uppercase"
                        style={{fontFamily: 'var(--font-display)'}}
                      >
                        Her Majesty
                      </p>
                      <p
                        className="mt-0.5 text-lg font-medium"
                        style={{fontFamily: 'var(--font-bangla)'}}
                      >
                        সোহানা
                      </p>
                    </div>
                    <span
                      className="font-display text-sm italic text-[#FDFBF7]/85"
                      style={{fontFamily: 'var(--font-display)'}}
                    >
                      The Priceless Kathgolap
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Poetic Confession & Lonely Island SVG Illustration Column */}
            <motion.div
              initial={{opacity: 0, x: 24}}
              whileInView={{opacity: 1, x: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
              className="flex flex-col justify-between rounded-2xl border border-[#EAE0D6] bg-[#FAF6F0]/80 p-7 sm:p-10 lg:col-span-7"
            >
              <div>
                <p
                  className="text-xs tracking-[0.2em] text-[#9F1239] uppercase"
                  style={{fontFamily: 'var(--font-display)'}}
                >
                  An Apology &amp; A Confession
                </p>

                <InkRevealText
                  as="blockquote"
                  delay={0.15}
                  stagger={0.045}
                  text="“সোহানা দুঃখিত, কষ্ট দেওয়ার জন্য, আপনি বরাবরই আমার কাছে একটা ভয়ঙ্কর নির্জন দ্বীপের একমাত্র দামী কাঠগোলাপ, যেটা পেতে হলে অনেক বাধা পার করে যেতে হবে।”"
                  className="mt-6 text-2xl leading-[1.75] font-normal text-[#1E1818] sm:text-[1.85rem] sm:leading-[1.75]"
                />
              </div>

              {/* Custom Animated Lonely Island & Lone Kathgolap SVG Illustration */}
              <div className="mt-8 border-t border-[#E6D9CE] pt-6">
                <LonelyIslandIllustrationSvg className="mx-auto h-auto w-full max-w-md" />
                <p
                  className="mt-2 text-center text-xs tracking-wide text-[#7A6B66]"
                  style={{fontFamily: 'var(--font-bangla)'}}
                >
                  চিত্র: নির্জন দ্বীপের চূড়ায় একমাত্র দামী কাঠগোলাপ
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section 3: Interactive Kathgolap Petals Garden */}
        <KathgolapNotes onPetalTouch={onCelebrate} />

        {/* Section 4: Interactive Marriage Proposal & Royal Promise Card */}
        <ProposalSection onCelebrate={onCelebrate} />
      </main>

      {/* Minimal Editorial Footer */}
      <footer className="relative z-10 border-t border-[#EAE0D6] px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p
            className="text-xs tracking-widest text-[#8A756B]"
            style={{fontFamily: 'var(--font-bangla)'}}
          >
            সোহানার জন্য · চিরন্তন ভালোবাসার নিবেদন
          </p>
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-xs font-medium text-[#7A6B66] transition-colors hover:text-[#9F1239] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9F1239]"
            style={{fontFamily: 'var(--font-bangla)'}}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>শুরু থেকে আবার দেখুন</span>
          </button>
        </div>
      </footer>
    </motion.div>
  );
}
