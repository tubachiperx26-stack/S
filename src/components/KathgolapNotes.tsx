import {AnimatePresence, motion} from 'motion/react';
import {useState} from 'react';
import {FloralDividerSvg, KathgolapFlowerSvg} from './RomanticSvgs';

interface KathgolapNotesProps {
  onPetalTouch: () => void;
}

interface PetalMemory {
  id: string;
  label: string;
  title: string;
  message: string;
}

const PETAL_MEMORIES: PetalMemory[] = [
  {
    id: 'petal-1',
    label: 'প্রথম পাপড়ি',
    title: 'আপনার হাসি',
    message: 'আপনার এক চিলতে হাসির কাছে পৃথিবীর সমস্ত সুখ আর সৌন্দর্য ম্লান হয়ে যায়।',
  },
  {
    id: 'petal-2',
    label: 'দ্বিতীয় পাপড়ি',
    title: 'নীরব অপেক্ষা',
    message: 'যত বাধাই আসুক, নির্জন দ্বীপের সেই কাঠগোলাপের জন্য আমি আজীবন পথ পাড়ি দিতে রাজি।',
  },
  {
    id: 'petal-3',
    label: 'তৃতীয় পাপড়ি',
    title: 'হৃদয়ের মার্জনা',
    message: 'অজান্তে দেওয়া প্রতিটা কষ্টের জন্য আমার নিঃশর্ত ক্ষমাপ্রার্থনা রইল, মহামান্য।',
  },
  {
    id: 'petal-4',
    label: 'চতুর্থ পাপড়ি',
    title: 'চিরন্তন প্রতিশ্রুতি',
    message: 'আজ, আগামীকাল এবং আমার শেষ নিঃশ্বাস পর্যন্ত আপনিই থাকবেন আমার একমাত্র রাজরানী।',
  },
];

export function KathgolapNotes({onPetalTouch}: KathgolapNotesProps) {
  const [openedIds, setOpenedIds] = useState<string[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  const handleTogglePetal = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
    if (!openedIds.includes(id)) {
      setOpenedIds((prev) => [...prev, id]);
    }
    onPetalTouch();
  };

  const activeMemory = PETAL_MEMORIES.find((item) => item.id === activeId) ?? null;

  return (
    <section
      id="garden"
      className="mx-auto mt-12 max-w-5xl px-6 py-10 text-center sm:mt-16 sm:py-14"
    >
      <FloralDividerSvg className="mx-auto mb-10 h-7 w-64 sm:w-72" />

      <motion.p
        initial={{opacity: 0, y: 10}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true}}
        transition={{duration: 0.7}}
        className="text-xs tracking-[0.22em] text-[#9F1239] uppercase"
        style={{fontFamily: 'var(--font-display)'}}
      >
        Sacred Petals · Interactive Garden
      </motion.p>

      <motion.h2
        initial={{opacity: 0, y: 14}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true}}
        transition={{duration: 0.8, delay: 0.1}}
        className="mt-3 text-balance text-2xl font-medium text-[#1E1818] sm:text-4xl"
        style={{fontFamily: 'var(--font-bangla)'}}
      >
        একটি করে কাঠগোলাপ ছুঁয়ে দেখুন
      </motion.h2>

      <p
        className="mt-2 text-sm text-[#7A6B66]"
        style={{fontFamily: 'var(--font-bangla)'}}
      >
        প্রতিটি ফুলে লুকানো আছে আপনার জন্য একটি ছোট্ট অনুভূতি · {openedIds.length}/৪টি খোলা হয়েছে
      </p>

      {/* Four Interactive Kathgolap Blossoms */}
      <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-6">
        {PETAL_MEMORIES.map((item, idx) => {
          const isOpened = openedIds.includes(item.id);
          const isActive = activeId === item.id;

          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => handleTogglePetal(item.id)}
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.7, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1]}}
              whileHover={{y: -5, scale: 1.03}}
              whileTap={{scale: 0.96}}
              className={`group relative flex cursor-pointer flex-col items-center rounded-2xl border px-4 py-6 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9F1239] ${
                isActive
                  ? 'border-[#9F1239]/50 bg-[#FBF2F4] shadow-[0_14px_34px_-16px_rgba(159,18,57,0.28)]'
                  : isOpened
                    ? 'border-[#DFCBB9] bg-[#F8F3EC]'
                    : 'border-[#EAE0D6] bg-[#FAF6F0]/75 hover:border-[#B0823E]/50 hover:bg-[#F8F3EC]'
              }`}
            >
              <div className="animate-float-slow" style={{animationDelay: `${idx * 0.7}s`}}>
                <KathgolapFlowerSvg className="h-20 w-20 sm:h-24 sm:w-24" delay={idx * 0.06} />
              </div>

              <span
                className="mt-3 text-sm font-medium text-[#1E1818]"
                style={{fontFamily: 'var(--font-bangla)'}}
              >
                {item.label}
              </span>
              <span
                className="mt-1 text-xs text-[#8A756B]"
                style={{fontFamily: 'var(--font-bangla)'}}
              >
                {isOpened ? item.title : 'স্পর্শ করুন'}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Revealed Poetic Whisper Card */}
      <div className="mt-7 min-h-[112px]">
        <AnimatePresence mode="wait">
          {activeMemory ? (
            <motion.div
              key={activeMemory.id}
              initial={{opacity: 0, y: 12, scale: 0.98}}
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={{opacity: 0, y: -8, scale: 0.98}}
              transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
              className="mx-auto max-w-2xl rounded-2xl border border-[#E5D7C8] bg-[#FFFDF9] px-6 py-6 shadow-[0_14px_38px_-22px_rgba(62,40,35,0.16)] sm:px-10"
            >
              <p
                className="text-xs tracking-[0.18em] text-[#9F1239]"
                style={{fontFamily: 'var(--font-bangla)'}}
              >
                {activeMemory.label} · {activeMemory.title}
              </p>
              <p
                className="mt-2.5 text-lg leading-relaxed text-[#1E1818] sm:text-xl"
                style={{fontFamily: 'var(--font-bangla)'}}
              >
                “{activeMemory.message}”
              </p>
            </motion.div>
          ) : (
            <motion.p
              key="hint"
              initial={{opacity: 0}}
              animate={{opacity: 0.75}}
              exit={{opacity: 0}}
              className="pt-4 text-sm italic text-[#8A756B]"
              style={{fontFamily: 'var(--font-bangla)'}}
            >
              উপরের যেকোনো একটি কাঠগোলাপে ট্যাপ করে বার্তা পড়ুন
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
