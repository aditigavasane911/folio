import React from 'react';
import { X, ArrowUpRight, Calendar, Tag } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#151515] text-white rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-[#FF6036] text-white flex items-center justify-center transition-colors backdrop-blur-sm"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {/* Card Artwork */}
        <div
          style={{ backgroundColor: project.bg || '#111111' }}
          className="relative w-full h-72 sm:h-96 overflow-hidden flex items-center justify-center p-4"
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-contain rounded-2xl block"
          />
        </div>

        {/* Content */}
        <div className="p-6 sm:p-10 flex flex-col gap-6 overflow-y-auto">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase font-semibold tracking-wider text-[#FF6036] mb-2">
                <Tag size={14} />
                <span>{project.category}</span>
                <span>·</span>
                <Calendar size={14} />
                <span>{project.year}</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-black tracking-tight">{project.title}</h3>
            </div>

            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF6036] hover:bg-[#e04a22] text-white font-semibold text-sm transition-colors"
            >
              <span>Connect with Aditi</span>
              <ArrowUpRight size={16} />
            </a>
          </div>

          <p className="text-white/80 text-base sm:text-lg leading-relaxed">
            {project.description}
          </p>

          <div className="pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <span className="text-white/40 block mb-1">Profile</span>
              <span className="font-semibold text-white">Aditi Anil Gavasane</span>
            </div>
            <div>
              <span className="text-white/40 block mb-1">Track</span>
              <span className="font-semibold text-white">{project.category}</span>
            </div>
            <div>
              <span className="text-white/40 block mb-1">Year</span>
              <span className="font-semibold text-white">{project.year}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
