import {motion} from 'motion/react';
import {Sparkles} from 'lucide-react';
import {KathgolapFlowerSvg, RoyalCrownCrestSvg} from './RomanticSvgs';

interface EntranceGateProps {
  onEnter: () => void;
}

export function EntranceGate({onEnter}: EntranceGateProps) {
  return (
    <motion.main
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0, scale: 1.03, filter: 'blur(6px)'}}
      transition={{duration: 0.75, ease: [0.16, 1, 0.3, 1]}}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#FDFBF7] px-6 py-16 text-center"
    >
      {/* Soft ambient radial light washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(244,201,122,0.16),transparent_55%),radial-gradient(circle_at_20%_78%,rgba(159,18,57,0.07),transparent_50%),radial-gradient(circle_at_82%_75%,rgba(176,130,62,0.09),transparent_50%)]"
      />

      {/* Decorative floating Kathgolap illustrations */}
      <div className="pointer-events-none absolute left-4 top-10 hidden opacity-70 sm:block lg:left-16 lg:top-16">
        <KathgolapFlowerSvg className="animate-float-slow h-28 w-28 lg:h-36 lg:w-36" delay={0.3} />
      </div>
      <div className="pointer-events-none absolute bottom-10 right-4 hidden opacity-70 sm:block lg:bottom-16 lg:right-16">
        <KathgolapFlowerSvg className="animate-float-slow h-24 w-24 lg:h-32 lg:w-32" delay={0.6} />
      </div>

      {/* Center Editorial Royal Crest & Invitation */}
      <div className="relative z-10 flex max-w-2xl flex-col items-center">
        <motion.p
          initial={{opacity: 0, y: 12}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.7, delay: 0.1}}
          className="font-display text-sm tracking-[0.28em] text-[#8A756B] uppercase"
          style={{fontFamily: 'var(--font-display)'}}
        >
          Queen
        </motion.p>

        <RoyalCrownCrestSvg className="mt-4 h-28 w-52 sm:h-32 sm:w-60" />

        <motion.h1
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1]}}
          className="mt-6 text-balance text-3xl leading-[1.55] font-medium tracking-tight text-[#1E1818] sm:text-4xl lg:text-[2.75rem]"
          style={{fontFamily: 'var(--font-bangla)'}}
        >
          মহামান্য রাজরানী, অনুগ্রহ পূর্বক মার্জনা করে প্রবেশ করুন
        </motion.h1>

        <motion.div
          initial={{opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, delay: 0.65, ease: [0.16, 1, 0.3, 1]}}
          className="mt-10"
        >
          <motion.button
            type="button"
            onClick={onEnter}
            whileHover={{scale: 1.045, y: -2}}
            whileTap={{scale: 0.97}}
            transition={{type: 'spring', stiffness: 360, damping: 22}}
            className="group relative inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full border border-[#9F1239]/25 bg-[#9F1239] px-10 py-3.5 text-lg font-medium text-[#FDFBF7] shadow-[0_14px_34px_-10px_rgba(159,18,57,0.45)] transition-colors duration-200 hover:bg-[#881337] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9F1239]"
            style={{fontFamily: 'var(--font-bangla)'}}
          >
            <span
              aria-hidden="true"
              className="shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />
            <Sparkles className="h-4 w-4 text-[#FDE68A] transition-transform duration-300 group-hover:rotate-12" />
            <span className="whitespace-nowrap">প্রবেশ</span>
          </motion.button>
        </motion.div>

        <motion.p
          initial={{opacity: 0}}
          animate={{opacity: 0.75}}
          transition={{duration: 1, delay: 1.05}}
          className="mt-10 text-xs tracking-wide text-[#7A6B66]"
          style={{fontFamily: 'var(--font-bangla)'}}
        >
          পর্দার যেকোনো জায়গায় স্পর্শ করুন · জাদুকরী অনুভূতির জন্য
        </motion.p>
      </div>
    </motion.main>
  );
}
