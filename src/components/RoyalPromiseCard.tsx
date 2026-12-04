import {motion} from 'motion/react';
import {Download, MessageCircleHeart} from 'lucide-react';
import {useMemo, useState} from 'react';
import {KathgolapFlowerSvg} from './RomanticSvgs';

const WHATSAPP_NUMBER = '8801781146747';

export function RoyalPromiseCard() {
  const [downloaded, setDownloaded] = useState(false);

  const formattedDate = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('bn-BD', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date());
    } catch {
      return new Date().toLocaleDateString();
    }
  }, []);

  const whatsappHref = useMemo(() => {
    const message =
      'হ্যাঁ, আমি রাজি ❤️ আমার মহামান্য রাজরানী সোহানার পক্ষ থেকে চিরদিনের অঙ্গীকার রইল 🌸';
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }, []);

  const handleDownloadCard = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Warm alabaster parchment background
    const bgGrad = ctx.createLinearGradient(0, 0, 1200, 800);
    bgGrad.addColorStop(0, '#FDFBF7');
    bgGrad.addColorStop(0.5, '#FBF5EC');
    bgGrad.addColorStop(1, '#F5E9DF');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1200, 800);

    // Subtle radial golden glow
    const radial = ctx.createRadialGradient(600, 340, 40, 600, 340, 520);
    radial.addColorStop(0, 'rgba(244, 201, 122, 0.22)');
    radial.addColorStop(1, 'rgba(253, 251, 247, 0)');
    ctx.fillStyle = radial;
    ctx.fillRect(0, 0, 1200, 800);

    // Double antique-gold hairline border
    ctx.strokeStyle = '#B0823E';
    ctx.lineWidth = 2;
    ctx.strokeRect(42, 42, 1116, 716);
    ctx.strokeStyle = 'rgba(159, 18, 57, 0.28)';
    ctx.lineWidth = 1;
    ctx.strokeRect(56, 56, 1088, 688);

    // Draw stylized 5-petal Kathgolap emblem at top center
    ctx.save();
    ctx.translate(600, 175);
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate((Math.PI * 2 * i) / 5);
      ctx.fillStyle = '#FFFDF9';
      ctx.strokeStyle = '#B0823E';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-18, -22, -20, -56, 0, -68);
      ctx.bezierCurveTo(20, -56, 18, -22, 0, 0);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = 'rgba(244, 201, 122, 0.55)';
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.bezierCurveTo(-7, -14, -7, -26, 0, -34);
      ctx.bezierCurveTo(7, -26, 7, -14, 0, -2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = '#E5A93B';
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Typography
    ctx.textAlign = 'center';
    ctx.fillStyle = '#9F1239';
    ctx.font = '600 22px Georgia, serif';
    ctx.fillText('ROYAL PROMISE CERTIFICATE · QUEEN', 600, 290);

    ctx.fillStyle = '#1E1818';
    ctx.font = '600 50px "Noto Serif Bengali", Georgia, serif';
    ctx.fillText('মহামান্য রাজরানী সোহানা', 600, 378);

    ctx.fillStyle = '#5C4E4B';
    ctx.font = '400 28px "Noto Serif Bengali", Georgia, serif';
    ctx.fillText('“নির্জন দ্বীপের একমাত্র দামী কাঠগোলাপ আজ চিরকালের হলো”', 600, 452);

    // Decorative divider line
    ctx.strokeStyle = '#D6C4B2';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(320, 515);
    ctx.lineTo(880, 515);
    ctx.stroke();

    ctx.fillStyle = '#9F1239';
    ctx.font = 'italic 600 42px Georgia, serif';
    ctx.fillText('She Said Yes!', 600, 588);

    ctx.fillStyle = '#7A6B66';
    ctx.font = '400 22px "Noto Serif Bengali", Georgia, serif';
    ctx.fillText(`অঙ্গীকারের তারিখ: ${formattedDate}  ·  সবসময়ের জন্য`, 600, 665);

    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = 'Queen-Sohana-Promise.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloaded(true);
  };

  return (
    <motion.div
      initial={{opacity: 0, y: 18}}
      animate={{opacity: 1, y: 0}}
      transition={{delay: 0.75, duration: 0.8, ease: [0.16, 1, 0.3, 1]}}
      className="mx-auto mt-10 max-w-xl"
    >
      {/* Commemorative Royal Promise Card */}
      <div className="relative overflow-hidden rounded-2xl border border-[#D9C4AF] bg-[#FFFDF9] p-6 text-center shadow-[0_18px_44px_-22px_rgba(159,18,57,0.2)] sm:p-8">
        <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#B0823E]/25" />

        <div className="relative z-10 flex flex-col items-center">
          <KathgolapFlowerSvg className="h-14 w-14" delay={0.2} />

          <p
            className="mt-2 text-[11px] tracking-[0.26em] text-[#9F1239] uppercase"
            style={{fontFamily: 'var(--font-display)'}}
          >
            Royal Promise Certificate
          </p>

          <h3
            className="mt-2 text-2xl font-semibold text-[#1E1818]"
            style={{fontFamily: 'var(--font-bangla)'}}
          >
            রাজরানী সোহানা · অঙ্গীকারপত্র
          </h3>

          <p
            className="mt-2 text-sm text-[#6B5E5B]"
            style={{fontFamily: 'var(--font-bangla)'}}
          >
            তারিখ: {formattedDate} · আজ থেকে চিরদিন
          </p>

          <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
            <motion.a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{scale: 1.03, y: -1}}
              whileTap={{scale: 0.97}}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-full bg-[#9F1239] px-6 py-2.5 text-sm font-medium text-[#FDFBF7] shadow-[0_12px_28px_-8px_rgba(159,18,57,0.45)] transition-colors hover:bg-[#881337] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9F1239] sm:w-auto"
              style={{fontFamily: 'var(--font-bangla)'}}
            >
              <MessageCircleHeart className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap">WhatsApp-এ উত্তর পাঠান</span>
            </motion.a>

            <motion.button
              type="button"
              onClick={handleDownloadCard}
              whileHover={{scale: 1.03, y: -1}}
              whileTap={{scale: 0.97}}
              className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D4C5B9] bg-[#FDFBF7] px-6 py-2.5 text-sm font-medium text-[#1E1818] transition-colors hover:border-[#B0823E] hover:text-[#9F1239] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9F1239] sm:w-auto"
              style={{fontFamily: 'var(--font-bangla)'}}
            >
              <Download className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap">
                {downloaded ? 'কার্ড সেভ হয়েছে ✓' : 'অঙ্গীকার কার্ড সেভ করুন'}
              </span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
