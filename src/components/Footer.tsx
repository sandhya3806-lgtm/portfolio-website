import { useState } from 'react';
import { Github, Linkedin, Mail, RotateCcw } from 'lucide-react';
import type { ContactInfo } from '../types/portfolio';

interface FooterProps {
  ownerName: string;
  contact: ContactInfo;
  onResetDefaults: () => void;
}

export function Footer({ ownerName, contact, onResetDefaults }: FooterProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <footer className="border-t border-slate-800/80 bg-[#040711] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-display text-sm font-semibold text-slate-200">{ownerName}</p>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {ownerName}. Computer Science Portfolio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-slate-400">
          <a href="#home" className="hover:text-slate-200 transition-colors">
            Home
          </a>
          <a href="#about" className="hover:text-slate-200 transition-colors">
            About
          </a>
          <a href="#projects" className="hover:text-slate-200 transition-colors">
            Projects
          </a>
          <a href="#resume" className="hover:text-slate-200 transition-colors">
            Resume
          </a>

          {confirmReset ? (
            <span className="inline-flex items-center gap-2 pl-2 border-l border-slate-800">
              <button
                type="button"
                onClick={() => {
                  onResetDefaults();
                  setConfirmReset(false);
                }}
                className="text-rose-300 hover:text-rose-200 font-medium"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-slate-400 hover:text-slate-200"
              >
                Cancel
              </button>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-300 transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              Reset Data
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="w-9 h-9 rounded-lg border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="w-9 h-9 rounded-lg border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${contact.email}`}
            aria-label="Send email"
            className="w-9 h-9 rounded-lg border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
