import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { motion } from 'motion/react';
import {
  GmailGlyph,
  SocialIcon,
  WhatsAppGlyph,
} from '../components/common/SocialIcons';
import { PROFILE_DATA } from '../data/profile';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'whatsapp' | null>(
    null
  );

  const handleCopy = async (value: string, field: 'email' | 'whatsapp') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2200);
    } catch {
      // Clipboard fallback ignored if blocked by browser permissions
    }
  };

  return (
    <section id="contact" className="pt-20 pb-28 sm:pt-28 sm:pb-36">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-12">
        {/* Top Header: 05 Badge + Contact Me Title */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start gap-4"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#020207] text-xs font-extrabold tracking-tight text-white dark:bg-white dark:text-[#020207]">
            05
          </span>

          <h2 className="about-title-gradient font-poppins inline-block pb-1 text-[2.25rem] font-extrabold tracking-[-0.025em] sm:text-[2.75rem]">
            {PROFILE_DATA.contactTitle}
          </h2>
        </motion.div>

        {/* Two Stacked Direct Contact Cards: WhatsApp (Top) & Email (Bottom) */}
        <div className="mx-auto mt-12 max-w-[680px] space-y-6">
          {/* Card 1: WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="card-elevated card-elevated-hover rounded-[28px] border p-6 sm:p-8"
          >
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="glass-well flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl">
                  <WhatsAppGlyph className="h-9 w-9" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                    WhatsApp
                  </span>
                  <a
                    href={PROFILE_DATA.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block text-base font-bold text-[#140F3F] transition-colors hover:text-[#4F39F6] sm:text-lg dark:text-white dark:hover:text-[#A598FF]"
                  >
                    {PROFILE_DATA.whatsapp}
                  </a>
                </div>
              </div>

              <div className="flex w-full items-center gap-2 sm:w-auto sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE_DATA.whatsapp, 'whatsapp')}
                  className="glass-control inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2.5 text-xs font-bold text-[#140F3F] hover:text-[#4F39F6] sm:flex-none sm:gap-2 sm:px-4 dark:text-slate-200 dark:hover:text-[#A598FF] cursor-pointer"
                >
                  {copiedField === 'whatsapp' ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-600 dark:text-emerald-400">
                        Tersalin
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 shrink-0" />
                      <span>Salin Nomor</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE_DATA.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#020207] px-3.5 py-2.5 text-xs font-bold text-white transition-all hover:bg-[#140F3F] sm:flex-none sm:px-5 dark:bg-[#4F39F6] dark:hover:bg-[#6350FF]"
                >
                  <span>Chat WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Direct Email */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="card-elevated card-elevated-hover rounded-[28px] border p-6 sm:p-8"
          >
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="glass-well flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl">
                  <GmailGlyph className="h-7 w-9" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                    Direct Email
                  </span>
                  <a
                    href={`mailto:${PROFILE_DATA.email}`}
                    className="mt-0.5 block text-base font-bold text-[#140F3F] transition-colors hover:text-[#4F39F6] sm:text-lg dark:text-white dark:hover:text-[#A598FF]"
                  >
                    {PROFILE_DATA.email}
                  </a>
                </div>
              </div>

              <div className="flex w-full items-center gap-2 sm:w-auto sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE_DATA.email, 'email')}
                  className="glass-control inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2.5 text-xs font-bold text-[#140F3F] hover:text-[#4F39F6] sm:flex-none sm:gap-2 sm:px-4 dark:text-slate-200 dark:hover:text-[#A598FF] cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-600 dark:text-emerald-400">
                        Tersalin
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 shrink-0" />
                      <span>Salin Email</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#020207] px-3.5 py-2.5 text-xs font-bold text-white transition-all hover:bg-[#140F3F] sm:flex-none sm:px-5 dark:bg-[#4F39F6] dark:hover:bg-[#6350FF]"
                >
                  <span>Kirim Email</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            </div>

            {/* Social Links Row */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-200/60 pt-6 dark:border-white/10">
              {PROFILE_DATA.socials
                .filter((s) => s.id !== 'email')
                .map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-control inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[#140F3F] hover:-translate-y-0.5 hover:text-[#4F39F6] dark:text-slate-200 dark:hover:text-[#A598FF]"
                  >
                    <SocialIcon platform={social.id} className="h-3.5 w-3.5" />
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
