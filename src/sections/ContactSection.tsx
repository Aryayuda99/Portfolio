import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE_DATA } from '../data/profile';
import { GmailGlyph, SocialIcon } from '../components/common/SocialIcons';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored if blocked by browser permissions
    }
  };

  return (
    <section id="contact" className="pt-20 pb-28 sm:pt-28 sm:pb-36">
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10 lg:pr-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-[#140F3F] sm:text-4xl md:text-[2.75rem]">
            {PROFILE_DATA.contactTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-500 sm:text-base">
            {PROFILE_DATA.contactSubtitle}
          </p>
        </motion.div>

        {/* Direct Contact Card (No Contact Form per user preference) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="card-elevated mx-auto mt-12 max-w-[680px] rounded-[28px] border border-slate-100/90 p-6 sm:p-8"
        >
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F7F9FC] ring-1 ring-slate-100">
                <GmailGlyph className="h-7 w-9" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  Direct Email
                </span>
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  className="mt-0.5 block text-base font-bold text-[#140F3F] transition-colors hover:text-[#4020F6] sm:text-lg"
                >
                  {PROFILE_DATA.email}
                </a>
              </div>
            </div>

            <div className="flex w-full items-center gap-2.5 sm:w-auto">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-[#140F3F] transition-all hover:border-[#4020F6]/40 hover:text-[#4020F6] sm:flex-none cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span className="text-emerald-600">Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Salin Email</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#020207] px-5 py-2.5 text-xs font-bold text-white transition-all hover:bg-[#140F3F] sm:flex-none"
              >
                <span>Kirim Email</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Social Links Row */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-6">
            {PROFILE_DATA.socials
              .filter((s) => s.id !== 'email')
              .map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F7F9FC] px-4 py-2 text-xs font-semibold text-[#140F3F] transition-all hover:-translate-y-0.5 hover:bg-[#4020F6]/8 hover:text-[#4020F6]"
                >
                  <SocialIcon platform={social.id} className="h-3.5 w-3.5" />
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
