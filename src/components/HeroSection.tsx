import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Download, Pencil, Check } from 'lucide-react';
import type { EducationInfo, ProfileInfo } from '../types/portfolio';

interface HeroSectionProps {
  profile: ProfileInfo;
  education: EducationInfo;
  projectCount: number;
  isEditMode: boolean;
  onToggleEditMode: () => void;
  onUpdateProfile: (updated: ProfileInfo) => void;
  onDownloadResume: () => void;
}

export function HeroSection({
  profile,
  education,
  projectCount,
  isEditMode,
  onToggleEditMode,
  onUpdateProfile,
  onDownloadResume,
}: HeroSectionProps) {
  const [isEditingHero, setIsEditingHero] = useState(false);
  const [draft, setDraft] = useState<ProfileInfo>(profile);

  const startEditing = () => {
    setDraft(profile);
    setIsEditingHero(true);
  };

  const saveHero = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...draft,
      brandTitle: draft.fullName.trim() || draft.brandTitle,
    });
    setIsEditingHero(false);
  };

  const showEditControls = isEditMode || isEditingHero;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-16 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24"
    >
      {/* Subtle atmospheric indigo & blue gradient accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[56rem] h-[26rem] rounded-full bg-gradient-to-tr from-indigo-600/20 via-blue-500/12 to-violet-500/15 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {isEditingHero ? (
          <form
            onSubmit={saveHero}
            className="max-w-3xl p-6 sm:p-8 rounded-2xl bg-[#0B1124] border border-slate-800 space-y-4"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-lg font-semibold text-white">
                Edit Hero Introduction
              </h2>
              <button
                type="button"
                onClick={() => setIsEditingHero(false)}
                className="text-xs font-medium text-slate-400 hover:text-slate-200 px-2.5 py-1.5"
              >
                Cancel
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="hero-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Your Name (Main Heading)
                </label>
                <input
                  id="hero-name"
                  type="text"
                  value={draft.fullName}
                  onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                  required
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
                />
              </div>
              <div>
                <label htmlFor="hero-focus" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Primary Focus Area
                </label>
                <input
                  id="hero-focus"
                  type="text"
                  value={draft.focusArea}
                  onChange={(e) => setDraft({ ...draft, focusArea: e.target.value })}
                  required
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
                />
              </div>
            </div>

            <div>
              <label htmlFor="hero-kicker" className="block text-xs font-medium text-slate-300 mb-1.5">
                Developer Role Label
              </label>
              <input
                id="hero-kicker"
                type="text"
                value={draft.roleKicker}
                onChange={(e) => setDraft({ ...draft, roleKicker: e.target.value })}
                required
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
              />
            </div>

            <div>
              <label htmlFor="hero-headline" className="block text-xs font-medium text-slate-300 mb-1.5">
                Developer Tagline
              </label>
              <input
                id="hero-headline"
                type="text"
                value={draft.headline}
                onChange={(e) => setDraft({ ...draft, headline: e.target.value })}
                required
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
              />
            </div>

            <div>
              <label htmlFor="hero-bio" className="block text-xs font-medium text-slate-300 mb-1.5">
                Short Introduction
              </label>
              <textarea
                id="hero-bio"
                rows={3}
                value={draft.heroBio}
                onChange={(e) => setDraft({ ...draft, heroBio: e.target.value })}
                required
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400 resize-y"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors whitespace-nowrap"
              >
                <Check className="w-4 h-4" />
                Save Profile
              </button>
            </div>
          </form>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl"
          >
            <p className="text-sm sm:text-base font-medium text-indigo-300 tracking-wide mb-4">
              {profile.roleKicker}
            </p>

            {/* Name as Main Heading with subtle gradient typography */}
            <h1
              id="hero-heading"
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.04] [text-wrap:balance] bg-gradient-to-r from-white via-slate-100 to-indigo-300 bg-clip-text text-transparent mb-5"
            >
              {profile.fullName}
            </h1>

            {/* Professional Developer Tagline */}
            <p className="font-display text-xl sm:text-2xl lg:text-[1.7rem] font-medium text-slate-200 leading-snug [text-wrap:balance] max-w-3xl mb-6">
              {profile.headline}
            </p>

            {/* Short Introduction */}
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl mb-9">
              {profile.heroBio}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050814]"
              >
                View Projects
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-100 bg-[#0C1226] hover:bg-[#131B36] border border-slate-700/80 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <Download className="w-4 h-4 text-indigo-300" />
                Download Resume
              </button>

              <button
                type="button"
                onClick={onToggleEditMode}
                className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                  isEditMode
                    ? 'bg-indigo-500/15 border-indigo-400/60 text-indigo-200'
                    : 'bg-transparent border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                }`}
              >
                <Pencil className="w-3.5 h-3.5" />
                {isEditMode ? 'Editing Active' : 'Customize Details'}
              </button>
            </div>

            {showEditControls && (
              <div className="mt-5">
                <button
                  type="button"
                  onClick={startEditing}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300 hover:text-indigo-200 underline underline-offset-4"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Edit Name, Tagline & Introduction
                </button>
              </div>
            )}
          </motion.div>
        )}

        {/* Full-Width 4-Column Highlight Strip */}
        <div className="mt-14 pt-8 border-t border-slate-800/80 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="text-xs text-slate-400 mb-1">Academic Track</p>
            <p className="font-display text-base sm:text-lg font-semibold text-slate-100">
              {education.degree}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400 mb-1">Primary Focus</p>
            <p className="font-display text-base sm:text-lg font-semibold text-slate-100">
              {profile.focusArea}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400 mb-1">Featured Projects</p>
            <p className="font-display text-base sm:text-lg font-semibold text-slate-100 font-mono tabular-nums">
              {String(projectCount).padStart(2, '0')} Repositories
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400 mb-1">Expected Graduation</p>
            <p className="font-display text-base sm:text-lg font-semibold text-slate-100 font-mono tabular-nums">
              {education.graduationYear}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
