import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { DestinationImage } from './DestinationImage';

interface ImageGalleryModalProps {
  images: string[];
  activeIndex: number;
  isOpen: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function ImageGalleryModal({
  images,
  activeIndex,
  isOpen,
  title,
  subtitle,
  onClose,
  onSelectIndex,
}: ImageGalleryModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % images.length);
      }
      if (e.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, images.length, onClose, onSelectIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col bg-[#111613]/95 text-[#FAF7F2] backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photo gallery`}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
            <div>
              <h2 className="font-display text-lg font-medium text-[#FAF7F2]">{title}</h2>
              {subtitle && (
                <p className="text-xs text-[#FAF7F2]/70 mt-0.5">
                  {subtitle} · Frame {activeIndex + 1} of {images.length}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#FAF7F2] hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E3A]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center p-4 sm:p-10 min-h-0">
            {images.length > 1 && (
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex - 1 + images.length) % images.length)}
                aria-label="Previous image"
                className="absolute left-4 sm:left-8 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#1C1E1C]/75 border border-white/20 text-white hover:bg-[#C25E3A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E3A]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <div className="relative w-full max-w-5xl h-full max-h-[72vh] rounded-2xl overflow-hidden border border-white/10 bg-[#1A362B]/20">
              <DestinationImage
                src={images[activeIndex]}
                alt={`${title} view ${activeIndex + 1}`}
                title={title}
                subtitle={subtitle}
                className="w-full h-full object-contain"
              />
            </div>

            {images.length > 1 && (
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % images.length)}
                aria-label="Next image"
                className="absolute right-4 sm:right-8 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#1C1E1C]/75 border border-white/20 text-white hover:bg-[#C25E3A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E3A]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex items-center justify-center gap-3 px-6 py-4 border-t border-white/10 overflow-x-auto">
              {images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  aria-label={`View photo ${idx + 1}`}
                  className={`relative h-14 w-20 shrink-0 rounded-lg overflow-hidden border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E3A] ${
                    idx === activeIndex
                      ? 'border-[#C25E3A] opacity-100 scale-105'
                      : 'border-transparent opacity-55 hover:opacity-85'
                  }`}
                >
                  <DestinationImage
                    src={img}
                    alt={`${title} thumbnail ${idx + 1}`}
                    className="h-full w-full"
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
