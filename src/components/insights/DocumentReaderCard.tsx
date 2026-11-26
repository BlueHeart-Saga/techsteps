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
  subtitle = 'PDF DOCUMENT / TECHNICAL REPORT',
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
      {/* Dark Document Card */}
      <div
        className={`flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 sm:p-6 bg-[#09090b] border border-white/10 rounded-2xl my-4 gap-4 shadow-xl transition-all duration-300 hover:border-zinc-700 text-left ${className}`}
      >
        <div className="flex items-center gap-4 min-w-0 flex-1">
          {/* Document Icon Box */}
          <div className="p-3.5 bg-rose-950/40 border border-rose-500/20 text-rose-500 rounded-xl shrink-0 flex items-center justify-center">
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
          </div>

          {/* Title & Subtitle */}
          <div className="truncate">
            <h4 className="text-sm sm:text-base font-semibold text-zinc-100 leading-snug truncate mb-1">
              {title}
            </h4>
            <span className="text-[11px] font-mono font-medium text-zinc-400 tracking-wider uppercase block">
              {subtitle}
            </span>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="flex items-center gap-3 w-full sm:w-auto shrink-0">
          {/* OPEN READER BUTTON */}
          <button
            type="button"
            onClick={() => setIsReaderOpen(true)}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 text-xs font-bold tracking-wider uppercase bg-[#e11d48] hover:bg-[#be123c] text-white rounded-lg transition-all duration-200 shadow-md hover:shadow-rose-500/20 cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            OPEN READER
          </button>

          {/* DOWNLOAD BUTTON (Forces immediate direct download via proxy) */}
          <a
            href={downloadUrl}
            download={cleanName}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 text-xs font-bold tracking-wider uppercase border border-zinc-700 hover:border-zinc-500 bg-black hover:bg-zinc-900 text-white rounded-lg transition-all duration-200"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            DOWNLOAD
          </a>
        </div>
      </div>

      {/* Fullscreen In-Page Document Reader Modal */}
      {isReaderOpen && (
        <div className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-md flex flex-col animate-in fade-in duration-200">
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-zinc-950 border-b border-zinc-800">
            <div className="flex items-center gap-2.5 truncate mr-4">
              <span className="text-rose-500 shrink-0">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </span>
              <span className="text-sm font-semibold text-zinc-200 truncate">{title}</span>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              {/* Direct Download button inside Reader */}
              <a
                href={downloadUrl}
                download={cleanName}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-lg transition-colors"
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
                className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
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
          <div className="flex-1 bg-zinc-900/60 p-2 sm:p-4">
            <iframe
              src={`${previewUrl}#toolbar=0`}
              className="w-full h-full rounded-xl border border-zinc-800 bg-zinc-950"
              title={title}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default DocumentReaderCard;
