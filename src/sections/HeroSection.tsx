import { ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE_DATA } from '../data/profile';
import { SocialIcon } from '../components/common/SocialIcons';
import { useSmoothScroll } from '../components/layout/SmoothScrollProvider';

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_423px] lg:gap-12 xl:gap-20">
          {/* Left Column: Greeting, Name, Role, Social Bar, Bio, Dual CTAs */}
          <div className="flex flex-col items-start text-left">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="hero-greeting-gradient inline-block text-[20px] font-semibold leading-[40px] sm:text-[24px] sm:leading-[65px]"
            >
              {PROFILE_DATA.greeting}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="hero-headline-gradient inline-block text-[2.2rem] font-black leading-[1.2] tracking-[-0.015em] sm:-mt-3 sm:text-[42px] sm:leading-[65px] xl:text-[48px]"
            >
              {PROFILE_DATA.heroName}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="font-poppins mt-1 flex h-[35px] w-full max-w-[253px] flex-col justify-center whitespace-nowrap text-[20px] font-bold leading-[65px] text-[#020207] sm:text-[24px] dark:text-white"
            >
              {PROFILE_DATA.roleLabel}
            </motion.p>

            {/* Social Media Bar (Transparent Background) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 flex h-[40px] w-[179px] aspect-[179/40] items-center justify-between"
            >
              {PROFILE_DATA.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.id === 'email' ? undefined : '_blank'}
                  rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-transparent text-[#475569] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/80 hover:bg-white/65 hover:text-[#4F39F6] hover:shadow-xs hover:backdrop-blur-md dark:text-slate-300 dark:hover:border-white/15 dark:hover:bg-white/10 dark:hover:text-[#A598FF]"
                >
                  <SocialIcon platform={social.id} className="h-[18px] w-[18px]" />
                </a>
              ))}
            </motion.div>

            {/* Intro Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-[515px] text-sm leading-[1.75] text-[#475569] sm:text-[15px] dark:text-slate-300"
            >
              {PROFILE_DATA.heroDescription}
            </motion.p>

            {/* Dual CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollTo(PROFILE_DATA.ctaTarget)}
                className="group inline-flex items-center gap-2 rounded-full bg-[#020207] px-6 py-3 text-xs font-bold text-white shadow-[0_12px_26px_-8px_rgba(2,2,7,0.38)] transition-all duration-250 hover:-translate-y-0.5 hover:bg-[#140F3F] sm:px-7 sm:py-3.5 sm:text-sm dark:bg-[#4F39F6] dark:shadow-[0_12px_26px_-8px_rgba(79,57,246,0.5)] dark:hover:bg-[#6350FF] cursor-pointer"
              >
                <span>{PROFILE_DATA.ctaLabel}</span>
                <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo(PROFILE_DATA.secondaryCtaTarget)}
                className="glass-control group inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold text-[#020207] hover:-translate-y-0.5 hover:bg-white/85 hover:text-[#4F39F6] sm:px-7 sm:py-3.5 sm:text-sm dark:text-white dark:hover:bg-white/15 dark:hover:text-[#C2B8FF] cursor-pointer"
              >
                <span>{PROFILE_DATA.secondaryCtaLabel}</span>
                <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </motion.div>
          </div>

          {/* Right Column: Framed Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[340px] sm:max-w-[423px] lg:ml-auto lg:mr-0 lg:w-[423px]"
          >
            <img
              src={PROFILE_DATA.portraitSrc}
              alt={PROFILE_DATA.portraitAlt}
              width={423}
              height={482}
              fetchPriority="high"
              decoding="async"
              className="h-auto w-full object-contain transition-transform duration-700 hover:scale-[1.02]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
