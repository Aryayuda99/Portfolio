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
      className="relative flex min-h-screen items-center pt-28 pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-[1140px] px-6 sm:px-10 lg:pr-28">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[300px_1fr] lg:gap-16 xl:grid-cols-[320px_1fr] xl:gap-20">
          {/* Left Column: Portrait + Role Caption */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto flex w-full max-w-[280px] flex-col sm:max-w-[300px] lg:mx-0 lg:max-w-none"
          >
            <div className="overflow-hidden rounded-[32px] bg-[#EEF2F7] shadow-[0_24px_60px_-18px_rgba(15,23,43,0.12)]">
              <img
                src={PROFILE_DATA.portraitSrc}
                alt={PROFILE_DATA.portraitAlt}
                className="aspect-[1097/1585] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="mt-5 text-right text-base font-bold tracking-tight text-[#020207] sm:text-lg"
            >
              {PROFILE_DATA.roleLabel}
            </motion.p>
          </motion.div>

          {/* Right Column: Greeting, Headline, Social Bar, Primary CTA */}
          <div className="flex flex-col items-start text-left">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-base font-bold tracking-tight text-[#4020F6] sm:text-lg"
            >
              {PROFILE_DATA.greeting}{' '}
              <span className="inline-block origin-[70%_70%]" aria-hidden="true">
                👋
              </span>
            </motion.p>

            <h1 className="hero-headline-gradient mt-4 text-[2.65rem] font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-[3.5rem] md:text-[4rem] xl:text-[4.35rem]">
              {PROFILE_DATA.headlineLines.map((line, index) => (
                <motion.span
                  key={line}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.18 + index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            {/* Social Media Bar */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-[#FBFCFD] px-5 py-3.5 shadow-[0_6px_24px_-8px_rgba(15,23,43,0.06)] ring-1 ring-slate-100"
            >
              {PROFILE_DATA.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.id === 'email' ? undefined : '_blank'}
                  rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/90 bg-white text-[#475569] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4020F6]/40 hover:text-[#4020F6] hover:shadow-sm"
                >
                  <SocialIcon platform={social.id} className="h-[17px] w-[17px]" />
                </a>
              ))}
            </motion.div>

            {/* Primary CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7"
            >
              <button
                type="button"
                onClick={() => scrollTo(PROFILE_DATA.ctaTarget)}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#020207] px-7 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(2,2,7,0.45)] transition-all duration-250 hover:-translate-y-0.5 hover:bg-[#140F3F] cursor-pointer"
              >
                <span>{PROFILE_DATA.ctaLabel}</span>
                <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
