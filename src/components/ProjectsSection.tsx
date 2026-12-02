import { useState } from 'react';
import { Github, ArrowUpRight, Pencil, Plus } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  isEditMode: boolean;
  onUpdateProjects: (updated: ProjectItem[]) => void;
}

export function ProjectsSection({
  projects,
  isEditMode,
  onUpdateProjects,
}: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalMode, setModalMode] = useState<'view' | 'edit'>('view');

  const openModal = (project: ProjectItem, mode: 'view' | 'edit') => {
    setSelectedProject(project);
    setModalMode(mode);
  };

  const handleSaveProject = (updated: ProjectItem) => {
    const exists = projects.some((p) => p.id === updated.id);
    if (exists) {
      onUpdateProjects(projects.map((p) => (p.id === updated.id ? updated : p)));
    } else {
      onUpdateProjects([...projects, updated]);
    }
  };

  const handleDeleteProject = (id: string) => {
    onUpdateProjects(projects.filter((p) => p.id !== id));
  };

  const handleAddProject = () => {
    const draftProject: ProjectItem = {
      id: `project-${Date.now()}`,
      name: 'New Software Project',
      subtitle: 'Project Summary Title',
      description: 'Describe the problem solved, architecture, and practical impact of this project.',
      githubUrl: 'https://github.com/sandhya3806-lgtm',
      liveUrl: '',
      technologies: ['Python', 'JavaScript', 'SQL'],
      role: 'Developer',
      timeline: '2026',
      highlights: [
        'Implemented core system architecture and clean user workflows.',
      ],
    };
    openModal(draftProject, 'edit');
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-16 sm:py-20 border-t border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-indigo-300 mb-2">Projects</p>
            <h2
              id="projects-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]"
            >
              Selected software engineering work
            </h2>
          </div>

          <button
            type="button"
            onClick={handleAddProject}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-800 text-slate-200 hover:text-white hover:border-slate-700 bg-[#0A1022] transition-colors whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5 text-indigo-300" />
            Add Project
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="group relative rounded-2xl bg-gradient-to-b from-[#0C132A] to-[#080D1D] border border-slate-800/80 overflow-hidden flex flex-col justify-between transition-colors duration-200 hover:border-indigo-500/40"
            >
              {/* Subtle top gradient accent line */}
              <div
                aria-hidden="true"
                className="h-px w-full bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
              />

              <div className="p-6 sm:p-8 space-y-5 flex-1">
                <div className="flex items-center justify-between gap-4 text-xs text-slate-400">
                  <span>
                    {project.role} · <span className="font-mono tabular-nums">{project.timeline}</span>
                  </span>
                  <span className="font-mono tabular-nums text-indigo-300/80">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {project.name}
                  </h3>
                  <p className="text-sm font-medium text-indigo-300 mt-1">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {project.description}
                </p>

                {project.highlights.length > 0 && (
                  <ul className="space-y-2 pt-1">
                    {project.highlights.slice(0, 2).map((highlight, idx) => (
                      <li
                        key={idx}
                        className="text-xs sm:text-sm text-slate-400 leading-relaxed flex items-start gap-2.5"
                      >
                        <span className="text-indigo-400 font-mono text-xs mt-0.5">—</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Clean unboxed technology stack metadata */}
                <p className="text-xs font-mono text-slate-400 pt-2 border-t border-slate-800/60">
                  {project.technologies.join(' · ')}
                </p>
              </div>

              {/* Card Actions */}
              <div className="px-6 sm:px-8 py-4 border-t border-slate-800/70 bg-[#070B18]/60 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-indigo-300 transition-colors whitespace-nowrap"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => openModal(project, 'view')}
                    className="text-sm font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap"
                  >
                    Project Details
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => openModal(project, 'edit')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                    isEditMode
                      ? 'border-indigo-400/50 bg-indigo-500/10 text-indigo-200'
                      : 'border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                  }`}
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Edit
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        initialMode={modalMode}
        canDelete={projects.length > 1}
        onClose={() => setSelectedProject(null)}
        onSave={handleSaveProject}
        onDelete={handleDeleteProject}
      />
    </section>
  );
}
