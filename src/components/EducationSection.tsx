import { useState } from 'react';
import { GraduationCap, Pencil, Check } from 'lucide-react';
import type { EducationInfo } from '../types/portfolio';

interface EducationSectionProps {
  education: EducationInfo;
  isEditMode: boolean;
  onUpdateEducation: (updated: EducationInfo) => void;
}

export function EducationSection({
  education,
  isEditMode,
  onUpdateEducation,
}: EducationSectionProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<EducationInfo>(education);

  const startEditing = () => {
    setDraft(education);
    setEditing(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateEducation(draft);
    setEditing(false);
  };

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-16 sm:py-20 border-t border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-indigo-300 mb-2">Education</p>
            <h2
              id="education-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]"
            >
              Academic background
            </h2>
          </div>

          {!editing && (
            <button
              type="button"
              onClick={startEditing}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                isEditMode
                  ? 'border-indigo-400/50 bg-indigo-500/10 text-indigo-200'
                  : 'border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
              }`}
            >
              <Pencil className="w-3.5 h-3.5" />
              Edit Education
            </button>
          )}
        </div>

        {editing ? (
          <form
            onSubmit={handleSave}
            className="p-6 sm:p-8 rounded-2xl bg-[#0A1022] border border-slate-800 space-y-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="edu-college" className="block text-xs font-medium text-slate-300 mb-1.5">
                  College / University
                </label>
                <input
                  id="edu-college"
                  type="text"
                  value={draft.college}
                  onChange={(e) => setDraft({ ...draft, college: e.target.value })}
                  required
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
                />
              </div>

              <div>
                <label htmlFor="edu-degree" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Degree
                </label>
                <input
                  id="edu-degree"
                  type="text"
                  value={draft.degree}
                  onChange={(e) => setDraft({ ...draft, degree: e.target.value })}
                  required
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
                />
              </div>

              <div>
                <label htmlFor="edu-branch" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Branch / Major
                </label>
                <input
                  id="edu-branch"
                  type="text"
                  value={draft.branch}
                  onChange={(e) => setDraft({ ...draft, branch: e.target.value })}
                  required
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
                />
              </div>

              <div>
                <label htmlFor="edu-academic-year" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Academic Year
                </label>
                <input
                  id="edu-academic-year"
                  type="text"
                  value={draft.academicYear}
                  onChange={(e) => setDraft({ ...draft, academicYear: e.target.value })}
                  required
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
                />
              </div>

              <div>
                <label htmlFor="edu-grad-year" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Graduation Year
                </label>
                <input
                  id="edu-grad-year"
                  type="text"
                  value={draft.graduationYear}
                  onChange={(e) => setDraft({ ...draft, graduationYear: e.target.value })}
                  required
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
                />
              </div>

              <div>
                <label htmlFor="edu-gpa" className="block text-xs font-medium text-slate-300 mb-1.5">
                  CGPA / Percentage
                </label>
                <input
                  id="edu-gpa"
                  type="text"
                  value={draft.gpa}
                  onChange={(e) => setDraft({ ...draft, gpa: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
                />
              </div>
            </div>

            <div>
              <label htmlFor="edu-coursework" className="block text-xs font-medium text-slate-300 mb-1.5">
                Relevant Coursework
              </label>
              <input
                id="edu-coursework"
                type="text"
                value={draft.coursework}
                onChange={(e) => setDraft({ ...draft, coursework: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
              />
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
                Save Education
              </button>
            </div>
          </form>
        ) : (
          <div className="p-6 sm:p-8 rounded-2xl bg-[#090F22] border border-slate-800/80">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 pb-6 border-b border-slate-800/70">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-indigo-500/12 border border-indigo-400/25 flex items-center justify-center shrink-0 mt-0.5">
                  <GraduationCap className="w-5 h-5 text-indigo-300" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {education.degree}
                  </h3>
                  <p className="text-base text-slate-200 mt-1">{education.branch}</p>
                  <p className="text-sm text-slate-400 mt-1">{education.college}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300 lg:text-right">
                <div>
                  <span className="block text-xs text-slate-400">Academic Year</span>
                  <span className="font-medium text-slate-100">{education.academicYear}</span>
                </div>
                <div>
                  <span className="block text-xs text-slate-400">Graduation</span>
                  <span className="font-mono tabular-nums font-medium text-slate-100">
                    {education.graduationYear}
                  </span>
                </div>
                {education.gpa && (
                  <div>
                    <span className="block text-xs text-slate-400">Academic Standing</span>
                    <span className="font-mono tabular-nums font-medium text-indigo-300">
                      {education.gpa}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {education.coursework && (
              <div className="pt-5">
                <p className="text-xs font-medium text-slate-400 mb-1.5">Relevant Coursework</p>
                <p className="text-sm text-slate-300 leading-relaxed">{education.coursework}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
