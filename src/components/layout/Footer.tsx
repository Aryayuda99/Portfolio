import { PROFILE_DATA } from '../../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/70 bg-[#FAFAFA] py-8 transition-colors duration-300 dark:border-white/10 dark:bg-[#070B16]">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col items-center justify-between gap-3 px-6 text-xs text-slate-500 sm:flex-row sm:px-12 dark:text-slate-400">
        <p className="font-medium text-[#140F3F]/80 dark:text-slate-200">
          &copy; {year} {PROFILE_DATA.fullName}.
        </p>
        <p className="text-slate-400 dark:text-slate-500">
          Built with React, TypeScript &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
