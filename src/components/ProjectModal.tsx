import { useEffect, useState } from 'react';
import { X, ExternalLink, Github, Check, Trash2 } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialMode: 'view' | 'edit';
  canDelete: boolean;
  onClose: () => void;
  onSave: (updated: ProjectItem) => void;
  onDelete: (id: string) => void;
}

export function ProjectModal({
  project,
  initialMode,
  canDelete,
  onClose,
  onSave,
  onDelete,
}: ProjectModalProps) {
  const [mode, setMode] = useState<'view' | 'edit'>(initialMode);
  const [draft, setDraft] = useState<ProjectItem | null>(project);
  const [techInput, setTechInput] = useState('');
  const [highlightsInput, setHighlightsInput] = useState('');

  useEffect(() => {
    setMode(initialMode);
    setDraft(project);
    if (project) {
      setTechInput(project.technologies.join(', '));
      setHighlightsInput(project.highlights.join('\n'));
    }
  }, [project, initialMode]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project || !draft) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const technologies = techInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    const highlights = highlightsInput
      .split('\n')
      .map((h) => h.trim())
      .filter(Boolean);

    onSave({
      ...draft,
      technologies: technologies.length > 0 ? technologies : ['Software Engineering'],
      highlights: highlights.length > 0 ? highlights : ['Practical engineering implementation.'],
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0A1022] border border-slate-800 p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-800">
          <div>
            <p className="text-xs font-medium text-indigo-300 mb-1">
              {mode === 'edit' ? 'Edit Project Details' : `${draft.role} · ${draft.timeline}`}
            </p>
            <h3 id="project-modal-title" className="font-display text-2xl font-bold text-white">
              {mode === 'edit' ? `Editing ${draft.name}` : draft.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 rounded-lg border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-900 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {mode === 'edit' ? (
          <form onSubmit={handleSubmit} className="pt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="proj-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Project Name
                </label>
                <input
                  id="proj-name"
                  type="text"
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  required
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
                />
              </div>

              <div>
                <label htmlFor="proj-subtitle" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Short Subtitle
                </label>
                <input
                  id="proj-subtitle"
                  type="text"
                  value={draft.subtitle}
                  onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
                  required
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="proj-role" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Role
                </label>
                <input
                  id="proj-role"
                  type="text"
                  value={draft.role}
                  onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                  required
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
                />
              </div>

              <div>
                <label htmlFor="proj-timeline" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Year / Timeline
                </label>
                <input
                  id="proj-timeline"
                  type="text"
                  value={draft.timeline}
                  onChange={(e) => setDraft({ ...draft, timeline: e.target.value })}
                  required
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
                />
              </div>
            </div>

            <div>
              <label htmlFor="proj-desc" className="block text-xs font-medium text-slate-300 mb-1.5">
                Project Description
              </label>
              <textarea
                id="proj-desc"
                rows={3}
                value={draft.description}
                onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                required
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400 resize-y"
              />
            </div>

            <div>
              <label htmlFor="proj-tech" className="block text-xs font-medium text-slate-300 mb-1.5">
                Technologies Used (comma-separated)
              </label>
              <input
                id="proj-tech"
                type="text"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                placeholder="Python, JavaScript, SQL, HTML, CSS"
                required
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
              />
            </div>

            <div>
              <label htmlFor="proj-highlights" className="block text-xs font-medium text-slate-300 mb-1.5">
                Key Features & Engineering Highlights (one per line)
              </label>
              <textarea
                id="proj-highlights"
                rows={4}
                value={highlightsInput}
                onChange={(e) => setHighlightsInput(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400 resize-y"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="proj-github" className="block text-xs font-medium text-slate-300 mb-1.5">
                  GitHub Repository URL
                </label>
                <input
                  id="proj-github"
                  type="url"
                  value={draft.githubUrl}
                  onChange={(e) => setDraft({ ...draft, githubUrl: e.target.value })}
                  required
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
                />
              </div>

              <div>
                <label htmlFor="proj-live" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Live Demo URL (optional)
                </label>
                <input
                  id="proj-live"
                  type="url"
                  value={draft.liveUrl || ''}
                  onChange={(e) => setDraft({ ...draft, liveUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
              {canDelete ? (
                <button
                  type="button"
                  onClick={() => {
                    onDelete(draft.id);
                    onClose();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-rose-300 hover:bg-rose-500/10 rounded-lg border border-rose-500/30"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete Project
                </button>
              ) : (
                <span />
              )}

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white rounded-lg border border-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg"
                >
                  <Check className="w-4 h-4" />
                  Save Project
                </button>
              </div>
            </div>
          </form>
        ) : (
          <div className="pt-6 space-y-6">
            <div>
              <p className="text-base font-medium text-slate-200 mb-2">{draft.subtitle}</p>
              <p className="text-sm text-slate-300 leading-relaxed">{draft.description}</p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-400 mb-2">Technologies</h4>
              <p className="text-sm text-indigo-200 font-mono">
                {draft.technologies.join(' · ')}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-400 mb-2.5">Key Highlights</h4>
              <ul className="space-y-2">
                {draft.highlights.map((item, idx) => (
                  <li key={idx} className="text-sm text-slate-300 leading-relaxed flex items-start gap-2.5">
                    <span className="text-indigo-400 font-mono text-xs mt-1">0{idx + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-800">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={draft.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors"
                >
                  <Github className="w-4 h-4" />
                  View on GitHub
                </a>

                {draft.liveUrl && (
                  <a
                    href={draft.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-200 border border-slate-700 hover:bg-slate-900 rounded-lg transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => setMode('edit')}
                className="text-xs font-medium text-indigo-300 hover:text-indigo-200 underline underline-offset-4"
              >
                Edit Project Fields
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
