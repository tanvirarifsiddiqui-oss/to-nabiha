import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import CinematicDivider from './CinematicDivider.jsx';
import ImageModal from './ImageModal.jsx';
import { galleryImages } from '../data/gallery.js';
import { galleryCopy } from '../data/sections.js';
import { theme } from '../config/theme.js';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  const closeModal = useCallback(() => setSelectedImage(null), []);

  return (
    <section className="relative overflow-hidden bg-midnight py-24 sm:py-32">
      <CinematicDivider />
      <CinematicDivider flip />
      <div className="page-shell relative z-10">
        <motion.div
          className="mb-12 max-w-2xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: theme.motion.sectionDuration, ease: theme.motion.softEase }}
        >
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.32em] text-rose/80">
            {galleryCopy.eyebrow}
          </p>
          <h2 className="cinematic-title text-[clamp(2.5rem,10.5vw,5.7rem)] font-semibold leading-[0.92]">
            {galleryCopy.title}
          </h2>
        </motion.div>

        <div className="columns-2 gap-4 sm:columns-3 sm:gap-5 lg:columns-4">
          {galleryImages.map((image, index) => (
            <motion.figure
              key={image.caption}
              className="portrait-frame reflection group relative mb-4 break-inside-avoid overflow-hidden rounded-[1.35rem] bg-white/[0.04] shadow-portrait sm:mb-5"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4 }}
              transition={{
                duration: 0.75,
                delay: Math.min(index * 0.035, 0.22),
                ease: theme.motion.softEase,
              }}
            >
              <button
                type="button"
                className="block w-full cursor-zoom-in text-left"
                aria-label={`Open ${image.caption} image`}
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image.src}
                  alt={`${image.caption} portrait placeholder`}
                  loading="lazy"
                  decoding="async"
                  className={`w-full object-cover transition duration-700 group-hover:scale-[1.045] ${
                    image.focus
                  } aspect-[3/3.72]`}
                />
                <figcaption className="absolute bottom-3 left-3 right-3 rounded-full border border-white/10 bg-midnight/34 px-3 py-2 text-center text-[0.68rem] uppercase tracking-[0.2em] text-white/70 backdrop-blur-md">
                  {image.caption}
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>
      <ImageModal image={selectedImage} onClose={closeModal} />
    </section>
  );
}
