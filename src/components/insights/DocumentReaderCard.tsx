import React, { useState, useEffect } from 'react';

interface DocumentReaderCardProps {
  title: string;
  fileId: string;
  downloadName?: string;
  subtitle?: string;
  className?: string;
}

export function DocumentReaderCard({
  title,
  fileId,
  downloadName,
  subtitle = 'Official PDF Document • Verified Safe',
  className = '',
}: DocumentReaderCardProps) {
  const [isReaderOpen, setIsReaderOpen] = useState(false);

  const cleanName = downloadName || (title.toLowerCase().endsWith('.pdf') ? title : `${title}.pdf`);
  const previewUrl = `/api/documents/${encodeURIComponent(cleanName)}?file=${encodeURIComponent(fileId)}&download=false`;
  const downloadUrl = `/api/documents/${encodeURIComponent(cleanName)}?file=${encodeURIComponent(fileId)}&download=true`;

  // Lock body scroll when modal is active and listen for Escape key
  useEffect(() => {
    if (!isReaderOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsReaderOpen(false);
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isReaderOpen]);

  return (
    <>
      {/* TechSteps Branded Document Card */}
      <div
        className={`flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 sm:p-6 bg-white border border-slate-200/90 rounded-2xl my-3 gap-4 shadow-xs hover:border-[#07572F]/40 transition-all duration-200 text-left ${className}`}
      >
        <div className="flex items-center gap-4 min-w-0 flex-1">
          {/* TechSteps Emerald Icon Box */}
          <div className="w-12 h-12 rounded-xl bg-[#EAF5F1] border border-[#07572F]/15 text-[#07572F] shrink-0 flex items-center justify-center">
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>

          {/* Title & Subtitle */}
          <div className="truncate">
            <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug truncate mb-1">
              {title}
            </h4>
            <span className="text-[11px] font-mono font-medium text-[#07572F] tracking-wider uppercase block">
              {subtitle}
            </span>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="flex items-center gap-3 w-full sm:w-auto shrink-0">
          {/* OPEN READER BUTTON (TechSteps Primary Emerald) */}
          <button
            type="button"
            onClick={() => setIsReaderOpen(true)}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 text-xs font-bold tracking-wider uppercase bg-[#07572F] hover:bg-[#054324] text-white rounded-xl transition-all duration-150 shadow-sm hover:shadow-md cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            OPEN READER
          </button>

          {/* DOWNLOAD BUTTON (TechSteps Secondary Outline) */}
          <a
            href={downloadUrl}
            download={cleanName}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 text-xs font-bold tracking-wider uppercase border border-slate-300 hover:border-[#07572F] bg-white hover:bg-slate-50 text-slate-800 rounded-xl transition-all duration-150 shadow-xs"
          >
            <svg className="w-4 h-4 text-[#07572F]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            DOWNLOAD
          </a>
        </div>
      </div>

      {/* Fullscreen In-Page Document Reader Modal */}
      {isReaderOpen && (
        <div className="fixed inset-0 z-[99999] bg-slate-950/95 backdrop-blur-md flex flex-col animate-in fade-in duration-200">
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-slate-900 border-b border-slate-800">
            <div className="flex items-center gap-2.5 truncate mr-4">
              <span className="text-emerald-400 shrink-0">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </span>
              <span className="text-sm font-semibold text-slate-100 truncate">{title}</span>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              {/* Direct Download button inside Reader */}
              <a
                href={downloadUrl}
                download={cleanName}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#07572F] hover:bg-[#054324] rounded-lg transition-colors shadow-xs"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download
              </a>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsReaderOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close Reader"
                title="Close (Esc)"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Embedded PDF iframe */}
          <div className="flex-1 bg-slate-900/60 p-2 sm:p-4">
            <iframe
              src={previewUrl}
              className="w-full h-full rounded-xl border border-slate-800 bg-slate-950"
              title={title}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default DocumentReaderCard;
