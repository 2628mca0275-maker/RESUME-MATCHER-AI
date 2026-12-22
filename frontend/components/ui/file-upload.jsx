import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, Loader2, CheckCircle2, X } from 'lucide-react';
import { cn } from '../../lib/utils';

/**
 * Aceternity UI-inspired FileUpload component.
 * Crisp white tile over a subtle square grid with drag/drop hover motion.
 */
export function FileUpload({
  onSelectFile,
  uploading = false,
  fileName = '',
  statusText = '',
  onClear,
  accept = '.pdf,application/pdf',
}) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFiles = (fileList) => {
    const file = fileList?.[0];
    if (file) onSelectFile?.(file);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="h-full w-full">
      <motion.div
        role="button"
        tabIndex={0}
        onClick={() => !uploading && inputRef.current?.click()}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !uploading) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        whileHover="hover"
        className={cn(
          'group relative flex h-full min-h-[268px] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed px-6 py-8 text-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40',
          dragOver
            ? 'border-blue-500 bg-blue-50/60'
            : 'border-slate-300 bg-slate-50/70 hover:border-blue-400 hover:bg-slate-50'
        )}
      >
        {/* Subtle square grid backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,white,transparent_78%)]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />

        {fileName && !uploading ? (
          <div className="relative z-10 flex w-full max-w-sm items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <FileText className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-slate-900">
                  {fileName}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-600" />
                  <span className="truncate">{statusText || 'Ready to analyze'}</span>
                </p>
              </div>
            </div>
            {onClear && (
              <button
                type="button"
                aria-label="Remove uploaded PDF"
                onClick={(e) => {
                  e.stopPropagation();
                  onClear();
                }}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        ) : (
          <div className="relative z-10 flex flex-col items-center">
            <div className="relative mb-4 flex h-16 w-16 items-center justify-center">
              <div
                aria-hidden="true"
                className={cn(
                  'absolute inset-0 rounded-xl border border-dashed border-blue-400/70 transition-opacity duration-200',
                  dragOver ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                )}
              />
              <motion.div
                variants={{
                  hover: { x: 4, y: -4 },
                }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className="relative z-10 flex h-14 w-14 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-[0_6px_18px_-8px_rgba(15,23,42,0.2)] transition-colors group-hover:text-blue-600"
              >
                {uploading ? (
                  <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
                ) : (
                  <Upload className="h-5 w-5" />
                )}
              </motion.div>
            </div>

            <p className="text-sm font-medium text-slate-900">
              {uploading ? 'Extracting text from PDF...' : 'Upload PDF resume'}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Drag and drop here, or click to browse · Max 10 MB
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
