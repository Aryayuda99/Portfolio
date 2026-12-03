import { PROFILE_DATA } from '../../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/70 bg-[#FAFAFA] py-8">
      <div className="mx-auto flex max-w-[1140px] flex-col items-center justify-between gap-3 px-6 text-xs text-slate-500 sm:flex-row sm:px-10">
        <p className="font-medium text-[#140F3F]/80">
          &copy; {year} {PROFILE_DATA.fullName}.
        </p>
        <p className="text-slate-400">
          Built with React, TypeScript &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
