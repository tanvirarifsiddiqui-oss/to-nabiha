import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function ImageModal({ image, onClose }) {
  useEffect(() => {
    if (!image) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [image, onClose]);

  return (
    <AnimatePresence>
      {image ? (
        <motion.div
          className="fixed inset-0 z-40 flex min-h-dvh items-center justify-center overflow-y-auto bg-midnight/82 px-4 py-6 backdrop-blur-2xl sm:py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${image.caption} image preview`}
          onClick={onClose}
        >
          <motion.div
            className="portrait-frame reflection relative my-auto w-full max-w-[min(92vw,28rem)] overflow-hidden rounded-[1.6rem] shadow-portrait"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-midnight/65 text-white/85 backdrop-blur-xl transition hover:text-white"
              aria-label="Close image preview"
              onClick={onClose}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <img
              src={image.src}
              alt={`${image.caption} enlarged preview`}
              className="max-h-[76dvh] w-full bg-midnight object-contain"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-midnight/86 to-transparent p-5 pt-20">
              <p className="text-xs uppercase tracking-[0.28em] text-blush/80">{image.caption}</p>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
