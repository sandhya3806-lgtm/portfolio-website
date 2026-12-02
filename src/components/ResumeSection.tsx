import { useRef, useState } from 'react';
import { Download, FileText, Upload, Trash2, Pencil, Check } from 'lucide-react';
import type { PortfolioData, ResumeInfo } from '../types/portfolio';

interface ResumeSectionProps {
  data: PortfolioData;
  isEditMode: boolean;
  onDownloadResume: () => void;
  onUpdateResume: (updated: ResumeInfo) => void;
}

export function ResumeSection({
  data,
  isEditMode,
  onDownloadResume,
  onUpdateResume,
}: ResumeSectionProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [editingSummary, setEditingSummary] = useState(false);
  const [summaryDraft, setSummaryDraft] = useState(data.resume.summary);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setUploadError('Please select a valid PDF file (.pdf).');
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      setUploadError('File exceeds 3 MB limit for browser storage. Please choose a smaller PDF.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const sizeKb = Math.max(1, Math.round(file.size / 1024));
        onUpdateResume({
          ...data.resume,
          uploadedFileName: file.name,
          uploadedFileSize: `${sizeKb} KB`,
          uploadedDataUrl: reader.result,
          lastUpdated: new Date().toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric',
          }),
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRemoveUploaded = () => {
    setUploadError(null);
    onUpdateResume({
      ...data.resume,
      uploadedFileName: null,
      uploadedFileSize: null,
      uploadedDataUrl: null,
    });
  };

  const saveSummary = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateResume({
      ...data.resume,
      summary: summaryDraft.trim() || data.resume.summary,
    });
    setEditingSummary(false);
  };

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="py-16 sm:py-20 border-t border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-indigo-300 mb-2">Resume</p>
            <h2
              id="resume-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]"
            >
              Curriculum Vitae & Placement Summary
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setSummaryDraft(data.resume.summary);
              setEditingSummary((prev) => !prev);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
              isEditMode || editingSummary
                ? 'border-indigo-400/50 bg-indigo-500/10 text-indigo-200'
                : 'border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
            }`}
          >
            <Pencil className="w-3.5 h-3.5" />
            {editingSummary ? 'Close Editor' : 'Edit Summary'}
          </button>
        </div>

        <div className="p-6 sm:p-8 rounded-2xl bg-[#090F22] border border-slate-800/80 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Structured Resume Overview */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-indigo-500/12 border border-indigo-400/25 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-indigo-300" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-white">
                  {data.profile.fullName} — Software Developer Resume
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  {data.resume.uploadedFileName
                    ? `Uploaded PDF: ${data.resume.uploadedFileName} (${data.resume.uploadedFileSize})`
                    : `Auto-generated PDF synced with portfolio · Updated ${data.resume.lastUpdated}`}
                </p>
              </div>
            </div>

            {editingSummary ? (
              <form onSubmit={saveSummary} className="space-y-3">
                <label htmlFor="resume-summary-input" className="block text-xs font-medium text-slate-300">
                  Resume Executive Summary
                </label>
                <textarea
                  id="resume-summary-input"
                  rows={4}
                  value={summaryDraft}
                  onChange={(e) => setSummaryDraft(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400 resize-y"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingSummary(false)}
                    className="px-3 py-1.5 text-xs font-medium text-slate-300 border border-slate-800 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Save Summary
                  </button>
                </div>
              </form>
            ) : (
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {data.resume.summary}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800/70 text-sm">
              <div>
                <p className="text-xs text-slate-400 mb-1">Degree</p>
                <p className="font-medium text-slate-100">{data.education.degree}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1">Core Languages</p>
                <p className="font-medium text-slate-100">
                  {data.skills
                    .slice(0, 4)
                    .map((s) => s.name)
                    .join(', ')}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1">Key Projects</p>
                <p className="font-medium text-slate-100">
                  {data.projects
                    .slice(0, 2)
                    .map((p) => p.name)
                    .join(' · ')}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Download & Upload Actions */}
          <div className="lg:col-span-5 p-5 sm:p-6 rounded-xl bg-[#050814] border border-slate-800 space-y-4">
            <h4 className="font-display text-base font-semibold text-white">
              Resume Actions
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              {data.resume.uploadedFileName
                ? 'Your custom PDF resume is active and ready for recruiters to download.'
                : 'Downloads a cleanly formatted PDF generated from your current portfolio details until you upload a custom PDF.'}
            </p>

            <div className="flex flex-col gap-3 pt-1">
              <button
                type="button"
                onClick={onDownloadResume}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                Download Resume (PDF)
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileUpload}
                className="hidden"
                aria-label="Upload PDF resume"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-200 bg-[#0C1226] hover:bg-[#131B36] border border-slate-700/80 rounded-lg transition-colors whitespace-nowrap"
              >
                <Upload className="w-4 h-4 text-indigo-300" />
                {data.resume.uploadedFileName ? 'Replace Custom PDF' : 'Upload Custom PDF'}
              </button>

              {data.resume.uploadedFileName && (
                <button
                  type="button"
                  onClick={handleRemoveUploaded}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-400 hover:text-rose-300 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Revert to Auto-Generated PDF
                </button>
              )}
            </div>

            {uploadError && (
              <p role="alert" className="text-xs text-rose-300 pt-1">
                {uploadError}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
