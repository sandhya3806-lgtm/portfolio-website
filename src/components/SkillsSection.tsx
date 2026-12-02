import { useState } from 'react';
import { Pencil, Plus, Trash2, Check } from 'lucide-react';
import type { SkillCategory, SkillItem } from '../types/portfolio';

interface SkillsSectionProps {
  skills: SkillItem[];
  isEditMode: boolean;
  onUpdateSkills: (updated: SkillItem[]) => void;
}

const CATEGORIES: Array<'All' | SkillCategory> = [
  'All',
  'Languages',
  'Web & Frontend',
  'Data & Tools',
];

function inferLevelLabel(value: number): string {
  if (value >= 90) return 'Advanced';
  if (value >= 75) return 'Proficient';
  if (value >= 55) return 'Intermediate';
  return 'Foundational';
}

export function SkillsSection({ skills, isEditMode, onUpdateSkills }: SkillsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | SkillCategory>('All');
  const [editing, setEditing] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<SkillCategory>('Languages');
  const [newProficiency, setNewProficiency] = useState(80);

  const showEditor = isEditMode || editing;

  const filteredSkills =
    activeCategory === 'All'
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  const handleSkillChange = (
    id: string,
    field: keyof SkillItem,
    value: string | number
  ) => {
    const updated = skills.map((skill) => {
      if (skill.id !== id) return skill;
      if (field === 'proficiency') {
        const clamped = Math.max(10, Math.min(100, Number(value) || 10));
        return {
          ...skill,
          proficiency: clamped,
          levelLabel: inferLevelLabel(clamped),
        };
      }
      return { ...skill, [field]: value };
    });
    onUpdateSkills(updated);
  };

  const handleDeleteSkill = (id: string) => {
    onUpdateSkills(skills.filter((s) => s.id !== id));
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    const clamped = Math.max(10, Math.min(100, newProficiency));
    const newSkill: SkillItem = {
      id: `skill-${Date.now()}`,
      name: trimmed,
      category: newCategory,
      proficiency: clamped,
      levelLabel: inferLevelLabel(clamped),
    };
    onUpdateSkills([...skills, newSkill]);
    setNewName('');
    setNewProficiency(80);
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-16 sm:py-20 border-t border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-indigo-300 mb-2">Technical Skills</p>
            <h2
              id="skills-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]"
            >
              Core languages, web stack, and tooling
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Segmented Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#0A1022] border border-slate-800"
            >
              {CATEGORIES.map((category) => {
                const selected = activeCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setEditing((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                showEditor
                  ? 'border-indigo-400/60 bg-indigo-500/15 text-indigo-200'
                  : 'border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
              }`}
            >
              {editing ? <Check className="w-3.5 h-3.5" /> : <Pencil className="w-3.5 h-3.5" />}
              {editing ? 'Done' : 'Edit Skills'}
            </button>
          </div>
        </div>

        {/* Skills Grid */}
        {filteredSkills.length === 0 ? (
          <div className="p-8 rounded-2xl bg-[#090F22] border border-slate-800 text-center text-sm text-slate-400">
            No skills listed in this category yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSkills.map((skill) => (
              <div
                key={skill.id}
                className="p-5 rounded-2xl bg-[#090F22] border border-slate-800/80 flex flex-col justify-between gap-4"
              >
                {showEditor ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        aria-label={`Skill name for ${skill.name}`}
                        value={skill.name}
                        onChange={(e) => handleSkillChange(skill.id, 'name', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-sm font-semibold rounded-md bg-[#050814] border border-slate-700 text-white focus:outline-none focus:border-indigo-400"
                      />
                      <button
                        type="button"
                        onClick={() => handleDeleteSkill(skill.id)}
                        aria-label={`Delete ${skill.name}`}
                        className="p-1.5 rounded-md text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <select
                        aria-label={`Category for ${skill.name}`}
                        value={skill.category}
                        onChange={(e) =>
                          handleSkillChange(skill.id, 'category', e.target.value as SkillCategory)
                        }
                        className="px-2.5 py-1.5 text-xs rounded-md bg-[#050814] border border-slate-700 text-slate-200 focus:outline-none focus:border-indigo-400"
                      >
                        <option value="Languages">Languages</option>
                        <option value="Web & Frontend">Web & Frontend</option>
                        <option value="Data & Tools">Data & Tools</option>
                      </select>

                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          min={10}
                          max={100}
                          aria-label={`Proficiency percentage for ${skill.name}`}
                          value={skill.proficiency}
                          onChange={(e) =>
                            handleSkillChange(skill.id, 'proficiency', Number(e.target.value))
                          }
                          className="w-full px-2.5 py-1.5 text-xs font-mono tabular-nums rounded-md bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
                        />
                        <span className="text-xs text-slate-400">%</span>
                      </div>
                    </div>

                    <input
                      type="range"
                      min={10}
                      max={100}
                      aria-label={`Adjust proficiency slider for ${skill.name}`}
                      value={skill.proficiency}
                      onChange={(e) =>
                        handleSkillChange(skill.id, 'proficiency', Number(e.target.value))
                      }
                      className="w-full accent-indigo-500 cursor-pointer"
                    />
                  </div>
                ) : (
                  <>
                    <div className="flex items-baseline justify-between gap-4">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-white">
                          {skill.name}
                        </h3>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {skill.category} · {skill.levelLabel}
                        </p>
                      </div>
                      <span className="font-mono tabular-nums text-sm font-medium text-indigo-300">
                        {skill.proficiency}%
                      </span>
                    </div>

                    <div
                      role="progressbar"
                      aria-valuenow={skill.proficiency}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${skill.name} proficiency`}
                      className="w-full h-2 rounded-full bg-slate-800/90 overflow-hidden"
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-blue-400 transition-[width] duration-300"
                        style={{ width: `${skill.proficiency}%` }}
                      />
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Add New Skill Form when editing */}
        {showEditor && (
          <form
            onSubmit={handleAddSkill}
            className="mt-6 p-5 rounded-2xl bg-[#0A1022] border border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-end gap-4"
          >
            <div className="flex-1">
              <label htmlFor="new-skill-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                Add Technical Skill
              </label>
              <input
                id="new-skill-name"
                type="text"
                placeholder="e.g., TypeScript, React, Docker"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full px-3.5 py-2 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-400"
              />
            </div>

            <div className="sm:w-44">
              <label htmlFor="new-skill-category" className="block text-xs font-medium text-slate-300 mb-1.5">
                Category
              </label>
              <select
                id="new-skill-category"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as SkillCategory)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
              >
                <option value="Languages">Languages</option>
                <option value="Web & Frontend">Web & Frontend</option>
                <option value="Data & Tools">Data & Tools</option>
              </select>
            </div>

            <div className="sm:w-28">
              <label htmlFor="new-skill-proficiency" className="block text-xs font-medium text-slate-300 mb-1.5">
                Level (%)
              </label>
              <input
                id="new-skill-proficiency"
                type="number"
                min={10}
                max={100}
                value={newProficiency}
                onChange={(e) => setNewProficiency(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              Add Skill
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
