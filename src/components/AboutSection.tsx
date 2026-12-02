import { useState } from 'react';
import { Pencil, Check } from 'lucide-react';
import type { AboutInfo } from '../types/portfolio';

interface AboutSectionProps {
  about: AboutInfo;
  isEditMode: boolean;
  onUpdateAbout: (updated: AboutInfo) => void;
}

export function AboutSection({ about, isEditMode, onUpdateAbout }: AboutSectionProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<AboutInfo>(about);

  const handleStartEdit = () => {
    setDraft(about);
    setEditing(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateAbout(draft);
    setEditing(false);
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 sm:py-20 border-t border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-indigo-300 mb-2">About</p>
            <h2
              id="about-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]"
            >
              Engineering foundation and career objective
            </h2>
          </div>

          {!editing && (
            <button
              type="button"
              onClick={handleStartEdit}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                isEditMode
                  ? 'border-indigo-400/50 bg-indigo-500/10 text-indigo-200'
                  : 'border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
              }`}
            >
              <Pencil className="w-3.5 h-3.5" />
              Edit About
            </button>
          )}
        </div>

        {editing ? (
          <form
            onSubmit={handleSave}
            className="p-6 rounded-2xl bg-[#0A1022] border border-slate-800 space-y-5"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div>
                <label htmlFor="about-intro" className="block text-xs font-medium text-slate-300 mb-2">
                  Professional Introduction
                </label>
                <textarea
                  id="about-intro"
                  rows={5}
                  value={draft.introduction}
                  onChange={(e) => setDraft({ ...draft, introduction: e.target.value })}
                  required
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400 resize-y"
                />
              </div>

              <div>
                <label htmlFor="about-objective" className="block text-xs font-medium text-slate-300 mb-2">
                  Career Objective
                </label>
                <textarea
                  id="about-objective"
                  rows={5}
                  value={draft.careerObjective}
                  onChange={(e) => setDraft({ ...draft, careerObjective: e.target.value })}
                  required
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400 resize-y"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white rounded-lg border border-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg"
              >
                <Check className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-12">
            {/* Two-column editorial text layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <div>
                <h3 className="text-sm font-semibold text-slate-200 mb-3">
                  Professional Introduction
                </h3>
                <p className="text-base text-slate-300 leading-relaxed">
                  {about.introduction}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#090F22] border border-slate-800/80">
                <h3 className="text-sm font-semibold text-indigo-300 mb-3">
                  Career Objective
                </h3>
                <p className="text-base text-slate-200 leading-relaxed">
                  {about.careerObjective}
                </p>
              </div>
            </div>

            {/* 3 Core Engineering Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-slate-800/60">
              {about.pillars.map((pillar) => (
                <div key={pillar.id} className="space-y-2">
                  <h4 className="font-display text-base font-semibold text-white">
                    {pillar.title}
                  </h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
