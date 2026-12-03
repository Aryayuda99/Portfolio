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
      <div className="mx-auto w-full max-w-[1060px] px-6 sm:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Left Column: Greeting, Name, Role, Social Bar, Bio, Dual CTAs */}
          <div className="flex flex-col items-start text-left">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-xl font-medium tracking-tight text-[#1E165C] sm:text-2xl"
            >
              {PROFILE_DATA.greeting}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="hero-headline-gradient mt-1.5 inline-block pb-1 text-[2.35rem] font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-5xl lg:text-[3.35rem]"
            >
              {PROFILE_DATA.heroName}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-lg font-extrabold tracking-tight text-[#020207] sm:text-xl"
            >
              {PROFILE_DATA.roleLabel}
            </motion.p>

            {/* Social Media Bar */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-slate-100 bg-white px-3 py-2 shadow-[0_6px_20px_-6px_rgba(15,23,43,0.06)]"
            >
              {PROFILE_DATA.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.id === 'email' ? undefined : '_blank'}
                  rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                  aria-label={social.label}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5F7FA] text-[#475569] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4020F6]/10 hover:text-[#4020F6]"
                >
                  <SocialIcon platform={social.id} className="h-[15px] w-[15px]" />
                </a>
              ))}
            </motion.div>

            {/* Intro Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-[500px] text-sm leading-[1.75] text-[#475569] sm:text-[15px]"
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
                className="group inline-flex items-center gap-2 rounded-full bg-[#020207] px-6 py-3 text-xs font-bold text-white shadow-[0_12px_26px_-8px_rgba(2,2,7,0.38)] transition-all duration-250 hover:-translate-y-0.5 hover:bg-[#140F3F] sm:px-7 sm:py-3.5 sm:text-sm cursor-pointer"
              >
                <span>{PROFILE_DATA.ctaLabel}</span>
                <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo(PROFILE_DATA.secondaryCtaTarget)}
                className="group inline-flex items-center gap-2 rounded-full border border-[#020207] bg-white px-6 py-3 text-xs font-bold text-[#020207] transition-all duration-250 hover:-translate-y-0.5 hover:bg-[#020207] hover:text-white sm:px-7 sm:py-3.5 sm:text-sm cursor-pointer"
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
            className="mx-auto w-full max-w-[340px] lg:ml-auto lg:mr-0 lg:max-w-[380px]"
          >
            <div className="overflow-hidden rounded-[28px] border-[5px] border-white bg-white shadow-[0_22px_55px_-16px_rgba(15,23,43,0.14)]">
              <img
                src={PROFILE_DATA.portraitSrc}
                alt={PROFILE_DATA.portraitAlt}
                loading="lazy"
                decoding="async"
                className="aspect-[10/10.6] w-full rounded-[22px] object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
