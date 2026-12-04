import {motion} from 'motion/react';

export function RoyalCrownCrestSvg({className = ''}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 220 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Delicate outer halo arc */}
      <motion.path
        d="M28 92C52 34 168 34 192 92"
        stroke="#B0823E"
        strokeWidth="0.9"
        strokeDasharray="3 4"
        initial={{pathLength: 0, opacity: 0}}
        animate={{pathLength: 1, opacity: 0.6}}
        transition={{duration: 1.8, ease: [0.16, 1, 0.3, 1]}}
      />

      {/* Base tiara band */}
      <motion.path
        d="M52 88C84 80 136 80 168 88"
        stroke="#9F1239"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{pathLength: 0}}
        animate={{pathLength: 1}}
        transition={{duration: 1.2, delay: 0.15, ease: [0.16, 1, 0.3, 1]}}
      />
      <motion.path
        d="M58 95C88 89 132 89 162 95"
        stroke="#B0823E"
        strokeWidth="1.1"
        strokeLinecap="round"
        initial={{pathLength: 0}}
        animate={{pathLength: 1}}
        transition={{duration: 1.2, delay: 0.25, ease: [0.16, 1, 0.3, 1]}}
      />

      {/* Crown spires */}
      <motion.path
        d="M55 86L44 48L77 66L110 26L143 66L176 48L165 86"
        stroke="#9F1239"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{pathLength: 0}}
        animate={{pathLength: 1}}
        transition={{duration: 1.6, delay: 0.2, ease: [0.16, 1, 0.3, 1]}}
      />

      {/* Inner filigree arches */}
      <motion.path
        d="M72 83C78 65 92 54 110 54C128 54 142 65 148 83"
        stroke="#B0823E"
        strokeWidth="1.1"
        strokeLinecap="round"
        initial={{pathLength: 0}}
        animate={{pathLength: 1}}
        transition={{duration: 1.4, delay: 0.5, ease: [0.16, 1, 0.3, 1]}}
      />

      {/* Royal center jewel & spire pearls */}
      <motion.circle
        cx="110"
        cy="20"
        r="4"
        fill="#FDFBF7"
        stroke="#B0823E"
        strokeWidth="1.4"
        initial={{scale: 0, opacity: 0}}
        animate={{scale: 1, opacity: 1}}
        transition={{duration: 0.6, delay: 1.1}}
      />
      <motion.circle
        cx="42"
        cy="43"
        r="2.8"
        fill="#FDFBF7"
        stroke="#9F1239"
        strokeWidth="1.2"
        initial={{scale: 0, opacity: 0}}
        animate={{scale: 1, opacity: 1}}
        transition={{duration: 0.5, delay: 1.2}}
      />
      <motion.circle
        cx="178"
        cy="43"
        r="2.8"
        fill="#FDFBF7"
        stroke="#9F1239"
        strokeWidth="1.2"
        initial={{scale: 0, opacity: 0}}
        animate={{scale: 1, opacity: 1}}
        transition={{duration: 0.5, delay: 1.2}}
      />
      <motion.path
        d="M110 64L115 71L110 78L105 71L110 64Z"
        fill="#9F1239"
        fillOpacity="0.16"
        stroke="#9F1239"
        strokeWidth="1.2"
        initial={{scale: 0, opacity: 0}}
        animate={{scale: 1, opacity: 1}}
        transition={{duration: 0.6, delay: 1.3}}
      />

      {/* Tiny ornamental stars */}
      <motion.path
        d="M22 52L24 57L29 59L24 61L22 66L20 61L15 59L20 57L22 52Z"
        fill="#B0823E"
        initial={{scale: 0, opacity: 0}}
        animate={{scale: [0.7, 1.1, 0.85], opacity: [0.4, 0.9, 0.5]}}
        transition={{duration: 3, repeat: Infinity, ease: 'easeInOut'}}
      />
      <motion.path
        d="M198 52L200 57L205 59L200 61L198 66L196 61L191 59L196 57L198 52Z"
        fill="#B0823E"
        initial={{scale: 0, opacity: 0}}
        animate={{scale: [0.8, 1.15, 0.8], opacity: [0.5, 0.95, 0.5]}}
        transition={{duration: 3.4, delay: 0.6, repeat: Infinity, ease: 'easeInOut'}}
      />
    </svg>
  );
}

export function KathgolapFlowerSvg({
  className = '',
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <motion.svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      initial={{opacity: 0, scale: 0.88, rotate: -6}}
      animate={{opacity: 1, scale: 1, rotate: 0}}
      transition={{duration: 1.1, delay, ease: [0.16, 1, 0.3, 1]}}
    >
      {/* Botanical leaves */}
      <motion.path
        d="M90 92C58 106 32 132 24 156C52 152 76 130 90 92Z"
        fill="#E8EDE3"
        stroke="#6B7B5C"
        strokeWidth="1.1"
        initial={{pathLength: 0, opacity: 0}}
        animate={{pathLength: 1, opacity: 0.9}}
        transition={{duration: 1.2, delay: delay + 0.1}}
      />
      <motion.path
        d="M92 92C126 104 150 128 158 152C130 148 106 128 92 92Z"
        fill="#E8EDE3"
        stroke="#6B7B5C"
        strokeWidth="1.1"
        initial={{pathLength: 0, opacity: 0}}
        animate={{pathLength: 1, opacity: 0.9}}
        transition={{duration: 1.2, delay: delay + 0.2}}
      />

      {/* Five Kathgolap (Plumeria) overlapping petals */}
      {[0, 72, 144, 216, 288].map((angle, idx) => (
        <g key={angle} transform={`rotate(${angle} 90 88)`}>
          <motion.path
            d="M90 88C75 68 73 34 90 22C107 34 105 68 90 88Z"
            fill="#FFFDF9"
            stroke="#B0823E"
            strokeWidth="1.15"
            initial={{scale: 0.6, opacity: 0}}
            animate={{scale: 1, opacity: 1}}
            transition={{
              duration: 0.9,
              delay: delay + 0.2 + idx * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
          />
          {/* Saffron golden blush near center */}
          <motion.path
            d="M90 86C84 74 84 62 90 55C96 62 96 74 90 86Z"
            fill="#F4C97A"
            fillOpacity="0.62"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{duration: 0.8, delay: delay + 0.55 + idx * 0.06}}
          />
        </g>
      ))}

      {/* Inner stamen glow */}
      <motion.circle
        cx="90"
        cy="88"
        r="7"
        fill="#E5A93B"
        initial={{scale: 0}}
        animate={{scale: 1}}
        transition={{duration: 0.6, delay: delay + 0.75}}
      />
      <circle cx="90" cy="88" r="3" fill="#FFF8E7" />
    </motion.svg>
  );
}

export function LonelyIslandIllustrationSvg({className = ''}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 420 230"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Celestial sky arc & crescent moon */}
      <motion.path
        d="M52 162C74 70 346 70 368 162"
        stroke="#D8C8B8"
        strokeWidth="1"
        strokeDasharray="4 6"
        initial={{pathLength: 0}}
        animate={{pathLength: 1}}
        transition={{duration: 2, ease: [0.16, 1, 0.3, 1]}}
      />
      <motion.path
        d="M312 46C300 48 294 60 299 71C304 82 317 85 327 79C316 80 307 72 306 61C305 53 308 48 312 46Z"
        fill="#F4E3C1"
        stroke="#B0823E"
        strokeWidth="1.2"
        initial={{opacity: 0, scale: 0.8}}
        animate={{opacity: 1, scale: 1}}
        transition={{duration: 1.1, delay: 0.4}}
      />

      {/* Twinkling stars */}
      {[
        {x: 96, y: 58, d: 0.2},
        {x: 152, y: 38, d: 0.5},
        {x: 256, y: 42, d: 0.8},
        {x: 344, y: 94, d: 1.1},
      ].map((star, idx) => (
        <motion.path
          key={idx}
          d={`M${star.x} ${star.y - 5}L${star.x + 1.4} ${star.y - 1.4}L${star.x + 5} ${star.y}L${star.x + 1.4} ${star.y + 1.4}L${star.x} ${star.y + 5}L${star.x - 1.4} ${star.y + 1.4}L${star.x - 5} ${star.y}L${star.x - 1.4} ${star.y - 1.4}Z`}
          fill="#B0823E"
          animate={{opacity: [0.35, 1, 0.35], scale: [0.85, 1.15, 0.85]}}
          transition={{duration: 2.8, delay: star.d, repeat: Infinity, ease: 'easeInOut'}}
        />
      ))}

      {/* Solitary island silhouette */}
      <motion.path
        d="M126 174C144 156 168 134 206 132C242 130 264 152 296 174"
        fill="#F3E9E2"
        stroke="#7D6B66"
        strokeWidth="1.4"
        strokeLinecap="round"
        initial={{pathLength: 0, opacity: 0}}
        animate={{pathLength: 1, opacity: 1}}
        transition={{duration: 1.5, delay: 0.2}}
      />

      {/* Slender tree branch rising on the island */}
      <motion.path
        d="M210 133C209 112 204 94 214 78"
        stroke="#5C4D48"
        strokeWidth="1.8"
        strokeLinecap="round"
        initial={{pathLength: 0}}
        animate={{pathLength: 1}}
        transition={{duration: 1.1, delay: 0.6}}
      />
      <motion.path
        d="M209 102C198 94 190 92 182 95"
        stroke="#5C4D48"
        strokeWidth="1.3"
        strokeLinecap="round"
        initial={{pathLength: 0}}
        animate={{pathLength: 1}}
        transition={{duration: 0.8, delay: 0.9}}
      />

      {/* Lone radiant Kathgolap blossom at the peak */}
      <g transform="translate(178, 36) scale(0.42)">
        <KathgolapFlowerSvg delay={0.7} />
      </g>

      {/* Ocean waves */}
      <motion.path
        d="M32 178C76 170 116 186 160 178C204 170 244 186 288 178C332 170 364 184 392 178"
        stroke="#9F1239"
        strokeOpacity="0.45"
        strokeWidth="1.3"
        strokeLinecap="round"
        animate={{x: [0, 8, 0]}}
        transition={{duration: 5, repeat: Infinity, ease: 'easeInOut'}}
      />
      <motion.path
        d="M58 194C98 187 136 201 178 194C220 187 262 201 304 194C334 189 356 196 374 194"
        stroke="#B0823E"
        strokeOpacity="0.5"
        strokeWidth="1.1"
        strokeLinecap="round"
        animate={{x: [0, -8, 0]}}
        transition={{duration: 6, repeat: Infinity, ease: 'easeInOut'}}
      />
      <motion.path
        d="M98 209C144 204 184 214 230 209C274 204 306 213 336 209"
        stroke="#9A8984"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeLinecap="round"
        animate={{x: [0, 5, 0]}}
        transition={{duration: 4.5, repeat: Infinity, ease: 'easeInOut'}}
      />
    </svg>
  );
}

export function FloralDividerSvg({className = ''}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 280 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <line x1="12" y1="14" x2="112" y2="14" stroke="#D9CEC4" strokeWidth="1" />
      <line x1="168" y1="14" x2="268" y2="14" stroke="#D9CEC4" strokeWidth="1" />
      <path
        d="M140 5C143 10 148 12 152 14C148 16 143 18 140 23C137 18 132 16 128 14C132 12 137 10 140 5Z"
        fill="#9F1239"
        fillOpacity="0.14"
        stroke="#B0823E"
        strokeWidth="1.1"
      />
      <circle cx="140" cy="14" r="2.2" fill="#9F1239" />
      <circle cx="120" cy="14" r="1.5" fill="#B0823E" />
      <circle cx="160" cy="14" r="1.5" fill="#B0823E" />
    </svg>
  );
}

export function CelebrationWreathSvg({className = ''}: {className?: string}) {
  return (
    <motion.svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      initial={{scale: 0.7, opacity: 0}}
      animate={{scale: 1, opacity: 1}}
      transition={{duration: 1, ease: [0.16, 1, 0.3, 1]}}
    >
      <motion.circle
        cx="110"
        cy="110"
        r="86"
        stroke="#B0823E"
        strokeWidth="1"
        strokeDasharray="4 5"
        animate={{rotate: 360}}
        transition={{duration: 42, repeat: Infinity, ease: 'linear'}}
        style={{transformOrigin: '110px 110px'}}
      />
      <motion.circle
        cx="110"
        cy="110"
        r="70"
        stroke="#9F1239"
        strokeOpacity="0.32"
        strokeWidth="1.2"
        initial={{pathLength: 0}}
        animate={{pathLength: 1}}
        transition={{duration: 1.3}}
      />
      {/* Intertwined twin hearts & Kathgolap center */}
      <motion.path
        d="M110 144C110 144 68 116 68 89C68 75 79 66 91 66C100 66 107 71 110 78C113 71 120 66 129 66C141 66 152 75 152 89C152 116 110 144 110 144Z"
        fill="#9F1239"
        fillOpacity="0.1"
        stroke="#9F1239"
        strokeWidth="1.8"
        initial={{pathLength: 0}}
        animate={{pathLength: 1}}
        transition={{duration: 1.4, delay: 0.2}}
      />
      <g transform="translate(65, 58) scale(0.5)">
        <KathgolapFlowerSvg delay={0.35} />
      </g>
    </motion.svg>
  );
}
