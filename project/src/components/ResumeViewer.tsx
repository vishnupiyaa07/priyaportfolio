import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, AlertCircle } from 'lucide-react';
import { profile } from '@/data/portfolioData';

export function useResumeAvailability() {
  const [available, setAvailable] = useState<boolean | null>(null);
  useEffect(() => {
    fetch(profile.resumePath, { method: 'HEAD' })
      .then((res) => setAvailable(res.ok && (res.headers.get('content-type')?.includes('pdf') ?? true)))
      .catch(() => setAvailable(false));
  }, []);
  return available;
}

export default function ResumeViewer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const available = useResumeAvailability();

  const download = () => {
    if (!available) return;
    const a = document.createElement('a');
    a.href = profile.resumePath;
    a.download = 'Vishnupriya_K_Resume.pdf';
    a.click();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[85] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
          <motion.div
            initial={{ scale: 0.94, y: 24 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.94, y: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="glass relative flex h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl"
            style={{ background: 'var(--bg-2)' }}
          >
            <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-3.5">
              <h3 className="flex items-center gap-2 text-sm font-bold" style={{ color: 'var(--text)' }}>
                <FileText size={16} className="text-[#3B82F6]" /> Vishnupriya_K_Resume.pdf
              </h3>
              <div className="flex items-center gap-2">
                {available && (
                  <button
                    onClick={download}
                    className="inline-flex items-center gap-2 rounded-lg bg-grad px-4 py-2 text-xs font-semibold text-white"
                  >
                    <Download size={14} /> Download
                  </button>
                )}
                <button
                  onClick={onClose}
                  aria-label="Close resume"
                  className="flex h-8 w-8 items-center justify-center rounded-lg glass"
                  style={{ color: 'var(--text)' }}
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {available === null && (
              <div className="flex flex-1 items-center justify-center">
                <p className="text-sm" style={{ color: 'var(--text-2)' }}>Checking for resume…</p>
              </div>
            )}

            {available === false && (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
                <AlertCircle size={36} className="text-amber-400" />
                <p className="text-sm font-semibold" style={{ color: 'var(--text)' }}>Resume is not available yet</p>
                <p className="max-w-sm text-xs" style={{ color: 'var(--text-2)' }}>
                  The resume file hasn't been added to the site yet. Once it's uploaded, the preview and download will appear here automatically.
                </p>
              </div>
            )}

            {available === true && (
              <object data={profile.resumePath} type="application/pdf" className="h-full w-full flex-1" aria-label="Resume document">
                <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
                  <p className="text-sm" style={{ color: 'var(--text-2)' }}>Inline PDF preview is not supported in this browser.</p>
                  <button onClick={download} className="rounded-xl bg-grad px-5 py-2.5 text-sm font-medium text-white">
                    Download the PDF instead
                  </button>
                </div>
              </object>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
