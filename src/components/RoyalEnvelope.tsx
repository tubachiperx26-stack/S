import {AnimatePresence, motion} from 'motion/react';
import {useState} from 'react';
import {KathgolapFlowerSvg} from './RomanticSvgs';

interface RoyalEnvelopeProps {
  onOpened: () => void;
  onSparkleBurst: () => void;
}

export function RoyalEnvelope({onOpened, onSparkleBurst}: RoyalEnvelopeProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleBreakSeal = () => {
    if (isOpening) return;
    setIsOpening(true);
    onSparkleBurst();
    window.setTimeout(() => {
      onOpened();
    }, 1150);
  };

  return (
    <motion.main
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0, scale: 1.04, filter: 'blur(6px)'}}
      transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#FDFBF7] px-6 py-16 text-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(244,201,122,0.16),transparent_60%),radial-gradient(circle_at_75%_80%,rgba(159,18,57,0.06),transparent_50%)]"
      />

      <motion.p
        initial={{opacity: 0, y: 10}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.7, delay: 0.15}}
        className="relative z-10 text-xs tracking-[0.26em] text-[#8A756B] uppercase"
        style={{fontFamily: 'var(--font-display)'}}
      >
        Royal Dispatch · For Sohana
      </motion.p>

      <motion.h2
        initial={{opacity: 0, y: 14}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.8, delay: 0.25}}
        className="relative z-10 mt-3 text-balance text-2xl font-medium text-[#1E1818] sm:text-3xl"
        style={{fontFamily: 'var(--font-bangla)'}}
      >
        আপনার নামে একটি সিলমোহর করা রাজকীয় চিঠি এসেছে
      </motion.h2>

      {/* Interactive Wax-Sealed Envelope */}
      <motion.div
        initial={{opacity: 0, y: 24, scale: 0.94}}
        animate={{opacity: 1, y: 0, scale: 1}}
        transition={{duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1]}}
        className="relative z-10 mt-10 w-full max-w-md"
        style={{perspective: '1100px'}}
      >
        <div
          onClick={handleBreakSeal}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleBreakSeal();
            }
          }}
          aria-label="সিলমোহর ভেঙে চিঠি খুলুন"
          className="group relative mx-auto aspect-[16/11] w-full cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#9F1239]"
        >
          {/* Letter sheet sliding upward when opening */}
          <motion.div
            initial={{y: 0, opacity: 0.85}}
            animate={
              isOpening
                ? {y: -76, opacity: 1}
                : {y: 0, opacity: 0.9}
            }
            transition={{duration: 0.75, delay: isOpening ? 0.28 : 0, ease: [0.16, 1, 0.3, 1]}}
            className="absolute inset-x-5 top-3 bottom-3 z-10 flex flex-col items-center justify-center rounded-xl border border-[#E5D7C8] bg-[#FFFDF9] p-6 shadow-md"
          >
            <KathgolapFlowerSvg className="h-14 w-14 opacity-90" />
            <p
              className="mt-2 text-sm font-medium text-[#9F1239]"
              style={{fontFamily: 'var(--font-bangla)'}}
            >
              মহামান্য সোহানা...
            </p>
          </motion.div>

          {/* Envelope Base Body */}
          <div className="absolute inset-0 z-20 overflow-hidden rounded-2xl border border-[#DECFC0] bg-gradient-to-br from-[#F7EFE5] via-[#F4E9DC] to-[#EDE0D1] shadow-[0_24px_60px_-22px_rgba(62,40,35,0.22)]">
            {/* Inner subtle gold frame */}
            <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#B0823E]/25" />

            {/* Bottom & side envelope folds via crisp SVG */}
            <svg
              viewBox="0 0 400 275"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <path
                d="M0 275 L200 135 L400 275 Z"
                fill="#EFE3D5"
                stroke="#D6C4B2"
                strokeWidth="1"
              />
              <path
                d="M0 0 L190 142 L0 275 Z"
                fill="#F5ECE1"
                stroke="#DFD0C1"
                strokeWidth="1"
              />
              <path
                d="M400 0 L210 142 L400 275 Z"
                fill="#F5ECE1"
                stroke="#DFD0C1"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* Top Flap (animates open in 3D) */}
          <motion.div
            initial={{rotateX: 0}}
            animate={isOpening ? {rotateX: -175} : {rotateX: 0}}
            transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
            style={{
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
            }}
            className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[58%]"
          >
            <svg
              viewBox="0 0 400 160"
              preserveAspectRatio="none"
              className="h-full w-full drop-shadow-[0_6px_10px_rgba(62,40,35,0.08)]"
              aria-hidden="true"
            >
              <path
                d="M4 0 L396 0 L200 152 Z"
                fill="#FAF3EA"
                stroke="#D6C4B2"
                strokeWidth="1.2"
              />
              <path
                d="M24 8 L376 8 L200 140 Z"
                fill="none"
                stroke="#B0823E"
                strokeOpacity="0.32"
                strokeWidth="1"
              />
            </svg>
          </motion.div>

          {/* Crimson & Gold Wax Seal */}
          <AnimatePresence>
            {!isOpening && (
              <motion.div
                exit={{scale: 1.5, opacity: 0, rotate: 24}}
                transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
                whileHover={{scale: 1.09}}
                whileTap={{scale: 0.94}}
                className="absolute left-1/2 top-[53%] z-40 -translate-x-1/2 -translate-y-1/2"
              >
                <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#B91C47] via-[#9F1239] to-[#7B0D2B] shadow-[0_10px_24px_-4px_rgba(159,18,57,0.55),inset_0_2px_6px_rgba(255,255,255,0.28)] ring-4 ring-[#B0823E]/35">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#FDE68A]/45">
                    <span
                      className="font-display text-2xl font-semibold tracking-wider text-[#FDE68A]"
                      style={{fontFamily: 'var(--font-display)'}}
                    >
                      Q
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <motion.button
        type="button"
        onClick={handleBreakSeal}
        disabled={isOpening}
        initial={{opacity: 0, y: 12}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.7, delay: 0.65}}
        className="relative z-10 mt-9 inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#D4C5B9] bg-[#FDFBF7] px-7 py-2.5 text-sm font-medium text-[#9F1239] shadow-sm transition-all hover:border-[#9F1239]/50 hover:bg-[#9F1239] hover:text-[#FDFBF7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9F1239] disabled:opacity-60"
        style={{fontFamily: 'var(--font-bangla)'}}
      >
        <span>{isOpening ? 'চিঠি খোলা হচ্ছে...' : 'সিলমোহর ভেঙে চিঠি খুলুন'}</span>
      </motion.button>
    </motion.main>
  );
}
