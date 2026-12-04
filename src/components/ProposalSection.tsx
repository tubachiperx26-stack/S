import {AnimatePresence, motion} from 'motion/react';
import {Heart, Sparkles} from 'lucide-react';
import {useState} from 'react';
import {CelebrationWreathSvg, FloralDividerSvg, KathgolapFlowerSvg} from './RomanticSvgs';
import {RoyalPromiseCard} from './RoyalPromiseCard';

interface ProposalSectionProps {
  onCelebrate: () => void;
}

const MAX_NO_CLICKS = 5;

const NO_PROMPTS = [
  '',
  'আরেকবার ভেবে দেখুন, মহামান্য...',
  'নির্জনের কাঠগোলাপ এত সহজে ফিরিয়ে দেবেন?',
  'হৃদয় কিন্তু এখনো অপেক্ষায় আছে...',
  'আর মাত্র একটি সুযোগ বাকি...',
];

export function ProposalSection({onCelebrate}: ProposalSectionProps) {
  const [noClicks, setNoClicks] = useState(0);
  const [accepted, setAccepted] = useState(false);

  const handleNoClick = () => {
    if (noClicks >= MAX_NO_CLICKS) return;
    setNoClicks((prev) => prev + 1);
  };

  const handleYesClick = () => {
    setAccepted(true);
    onCelebrate();
  };

  const hideNoButton = noClicks >= MAX_NO_CLICKS;

  // Smoothly scale Yes button size with each No click while keeping layout stable
  const yesFontSizeRem = 1.05 + noClicks * 0.28;
  const yesPadX = 2.4 + noClicks * 0.85;
  const yesPadY = 0.85 + noClicks * 0.34;
  const yesGlowOpacity = Math.min(0.28 + noClicks * 0.14, 0.85);

  const noScale = Math.max(0.55, 1 - noClicks * 0.11);
  const noOpacity = Math.max(0.25, 1 - noClicks * 0.16);

  return (
    <section
      id="proposal"
      className="relative mx-auto mt-12 max-w-4xl px-4 pb-24 pt-8 text-center sm:mt-16 sm:px-8"
    >
      <FloralDividerSvg className="mx-auto mb-12 h-7 w-64 sm:w-72" />

      <AnimatePresence mode="wait">
        {!accepted ? (
          <motion.div
            key="proposal-question"
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            exit={{opacity: 0, scale: 0.96}}
            transition={{duration: 0.8, ease: [0.16, 1, 0.3, 1]}}
            className="relative overflow-hidden rounded-3xl border border-[#E7DCD2] bg-[#F8F3EC]/70 px-6 py-12 shadow-[0_20px_50px_-25px_rgba(62,40,35,0.12)] sm:px-12 sm:py-16"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 opacity-40"
            >
              <KathgolapFlowerSvg className="h-36 w-36" delay={0.15} />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -left-12 opacity-40"
            >
              <KathgolapFlowerSvg className="h-36 w-36" delay={0.35} />
            </div>

            <motion.p
              initial={{opacity: 0}}
              whileInView={{opacity: 1}}
              viewport={{once: true}}
              transition={{duration: 0.7}}
              className="text-sm tracking-wide text-[#7A6B66] sm:text-base"
              style={{fontFamily: 'var(--font-bangla)'}}
            >
              সোহানা, সব বাধা পেরিয়ে আজ একটিমাত্র প্রশ্ন
            </motion.p>

            <motion.h2
              initial={{opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              transition={{duration: 0.85, delay: 0.1}}
              className="mt-4 text-balance text-4xl font-semibold tracking-tight text-[#1E1818] sm:text-6xl"
              style={{fontFamily: 'var(--font-display)'}}
            >
              Will u marry me?
            </motion.h2>

            {/* Gentle poetic reaction when No is clicked */}
            <div className="mt-4 min-h-[28px]">
              <AnimatePresence mode="wait">
                {noClicks > 0 && noClicks < MAX_NO_CLICKS && (
                  <motion.p
                    key={noClicks}
                    initial={{opacity: 0, y: 6}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -6}}
                    transition={{duration: 0.25}}
                    className="text-sm text-[#9F1239]"
                    style={{fontFamily: 'var(--font-bangla)'}}
                  >
                    {NO_PROMPTS[noClicks]}
                  </motion.p>
                )}
                {hideNoButton && (
                  <motion.p
                    key="only-yes"
                    initial={{opacity: 0, y: 6}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.35}}
                    className="text-sm font-medium text-[#9F1239]"
                    style={{fontFamily: 'var(--font-bangla)'}}
                  >
                    হৃদয়ের একমাত্র উত্তর এখন একটাই...
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Interactive Yes & No Buttons */}
            <div className="mt-8 flex min-h-[120px] flex-wrap items-center justify-center gap-5 sm:gap-8">
              <motion.button
                type="button"
                layout
                onClick={handleYesClick}
                whileHover={{scale: 1.05, y: -2}}
                whileTap={{scale: 0.96}}
                animate={{
                  boxShadow: `0 16px 40px -8px rgba(159, 18, 57, ${yesGlowOpacity})`,
                }}
                transition={{type: 'spring', stiffness: 300, damping: 20}}
                style={{
                  fontSize: `${yesFontSizeRem}rem`,
                  paddingLeft: `${yesPadX}rem`,
                  paddingRight: `${yesPadX}rem`,
                  paddingTop: `${yesPadY}rem`,
                  paddingBottom: `${yesPadY}rem`,
                  fontFamily: 'var(--font-display)',
                }}
                className="relative inline-flex max-w-full cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#9F1239] font-semibold tracking-wide text-[#FDFBF7] transition-colors duration-200 hover:bg-[#881337] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9F1239]"
              >
                <span
                  aria-hidden="true"
                  className="shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />
                <Heart className="h-[0.95em] w-[0.95em] fill-current text-[#FDE68A]" />
                <span className="whitespace-nowrap">Yes</span>
              </motion.button>

              <AnimatePresence>
                {!hideNoButton && (
                  <motion.button
                    key="no-btn"
                    type="button"
                    layout
                    onClick={handleNoClick}
                    initial={{opacity: 1, scale: 1}}
                    animate={{opacity: noOpacity, scale: noScale}}
                    exit={{opacity: 0, scale: 0.2, width: 0, paddingLeft: 0, paddingRight: 0}}
                    whileHover={{scale: noScale * 1.04}}
                    whileTap={{scale: noScale * 0.92}}
                    transition={{type: 'spring', stiffness: 320, damping: 22}}
                    style={{fontFamily: 'var(--font-display)'}}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#D4C5B9] bg-[#FDFBF7] px-8 py-3 text-lg font-medium text-[#5E524F] transition-colors duration-200 hover:border-[#B0823E] hover:text-[#1E1818] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9F1239]"
                  >
                    <span className="whitespace-nowrap">No</span>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="proposal-accepted"
            initial={{opacity: 0, scale: 0.92, y: 20}}
            animate={{opacity: 1, scale: 1, y: 0}}
            transition={{duration: 0.9, ease: [0.16, 1, 0.3, 1]}}
            className="relative overflow-hidden rounded-3xl border border-[#DFCBB9] bg-gradient-to-b from-[#FBF6EE] to-[#F5E8DE] px-6 py-12 shadow-[0_24px_60px_-20px_rgba(159,18,57,0.18)] sm:px-14 sm:py-16"
          >
            <CelebrationWreathSvg className="mx-auto h-44 w-44 sm:h-52 sm:w-52" />

            <motion.p
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{delay: 0.35, duration: 0.7}}
              className="mt-4 font-display text-sm tracking-[0.26em] text-[#9F1239] uppercase"
              style={{fontFamily: 'var(--font-display)'}}
            >
              Forever &amp; Always
            </motion.p>

            <motion.h2
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{delay: 0.5, duration: 0.8}}
              className="mt-3 text-balance text-3xl leading-[1.5] font-semibold text-[#1E1818] sm:text-5xl"
              style={{fontFamily: 'var(--font-bangla)'}}
            >
              চিরদিনের জন্য আমার মহামান্য রাজরানী — সোহানা
            </motion.h2>

            <motion.p
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{delay: 0.7, duration: 0.8}}
              className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#5C4E4B] sm:text-lg"
              style={{fontFamily: 'var(--font-bangla)'}}
            >
              আজ থেকে নির্জন দ্বীপের একমাত্র কাঠগোলাপটি আমার হৃদয়ের বাগানে চিরকাল ফুটে রইল। সবসময়ের জন্য, শুধু আপনি।
            </motion.p>

            <RoyalPromiseCard />

            <motion.div
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{delay: 0.95, duration: 0.7}}
              className="mt-7 flex justify-center"
            >
              <motion.button
                type="button"
                onClick={onCelebrate}
                whileHover={{scale: 1.04}}
                whileTap={{scale: 0.96}}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-medium text-[#9F1239] transition-colors hover:bg-[#9F1239]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9F1239]"
                style={{fontFamily: 'var(--font-bangla)'}}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span className="whitespace-nowrap">আরও কাঠগোলাপ ও ঝিলিক ছড়ান</span>
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
