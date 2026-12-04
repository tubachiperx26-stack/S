import {motion} from 'motion/react';

interface InkRevealTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: 'h1' | 'h2' | 'p' | 'blockquote';
  fontFamily?: string;
}

export function InkRevealText({
  text,
  className = '',
  delay = 0.1,
  stagger = 0.055,
  as = 'p',
  fontFamily = 'var(--font-bangla)',
}: InkRevealTextProps) {
  const words = text.split(' ');
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      style={{fontFamily}}
      initial="hidden"
      whileInView="visible"
      viewport={{once: true, amount: 0.25}}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            variants={{
              hidden: {
                opacity: 0,
                y: 16,
                filter: 'blur(4px)',
              },
              visible: {
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                transition: {
                  duration: 0.55,
                  delay: delay + index * stagger,
                  ease: [0.16, 1, 0.3, 1],
                },
              },
            }}
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </MotionTag>
  );
}
