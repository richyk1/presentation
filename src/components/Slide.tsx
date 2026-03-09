import { motion } from "motion/react";
import type { SlideData } from "../data/slides";

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -1000 : 1000,
    opacity: 0,
  }),
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.2 + i * 0.07, duration: 0.3 },
  }),
};

interface SlideProps {
  slide: SlideData;
  direction: number;
}

export default function Slide({ slide, direction }: SlideProps) {
  const hasQuotes = slide.quotes && slide.quotes.length > 0;
  const quotesBaseDelay = slide.content
    ? 0.2 + slide.content.length * 0.07 + 0.1
    : 0.3;

  const isTitle = slide.variant === "title";

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {/* Scrollable inner wrapper */}
      <div
        className={`flex h-full w-full flex-col items-center overflow-y-auto px-8 md:px-16 lg:px-24 ${
          isTitle ? "justify-center" : "justify-center pb-20"
        }`}
      >
        {/* Centered content container */}
        <div className="flex w-full max-w-3xl flex-col items-center">
          {/* Title */}
          {isTitle ? (
            <div className="flex items-center gap-4 sm:gap-6">
              <motion.img
                src="/mascot.png"
                alt="Mascot"
                className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 object-contain"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.05, type: "spring", stiffness: 200 }}
              />
              <motion.h1
                className="text-center font-bold tracking-tight text-slate-800 text-5xl sm:text-6xl md:text-7xl lg:text-8xl"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.4 }}
              >
                {slide.title}
              </motion.h1>
            </div>
          ) : (
            <motion.h1
              className="text-center font-bold tracking-tight text-slate-800 text-3xl sm:text-4xl md:text-5xl"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
            >
              {slide.title}
            </motion.h1>
          )}

          {/* Subtitle */}
          {slide.subtitle && (
            <motion.p
              className={`mt-6 text-center leading-relaxed text-slate-500 ${
                isTitle
                  ? "text-lg sm:text-xl md:text-2xl max-w-2xl"
                  : "text-base sm:text-lg md:text-xl max-w-2xl"
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.4 }}
            >
              {slide.subtitle}
            </motion.p>
          )}

          {/* Content list */}
          {slide.content && (
            <ul className="mt-14 w-full max-w-2xl space-y-1">
              {slide.content.map((item, i) => (
                <motion.li
                  key={i}
                  custom={i}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  className="py-2 text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed before:content-[''] before:inline-block before:w-1.5 before:h-1.5 before:rounded-full before:bg-indigo-400/60 before:mr-3 before:align-middle"
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          )}

          {/* Single quote */}
          {slide.quote && (
            <motion.blockquote
              className="mt-14 w-full max-w-2xl border-l-4 border-indigo-400/40 pl-6 sm:pl-8"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: slide.content
                  ? 0.2 + slide.content.length * 0.07 + 0.1
                  : 0.3,
                type: "spring",
                stiffness: 200,
              }}
            >
              <p className="text-base sm:text-lg md:text-xl italic text-slate-600 leading-relaxed">
                "{slide.quote}"
              </p>
              {slide.author && (
                <cite className="mt-4 block text-sm text-slate-400 not-italic">
                  -- {slide.author}
                </cite>
              )}
            </motion.blockquote>
          )}

          {/* Multiple quotes */}
          {hasQuotes && (
            <div className="mt-14 flex w-full max-w-2xl gap-5 flex-col sm:flex-row">
              {slide.quotes!.map((q, i) => (
                <motion.blockquote
                  key={i}
                  className="flex-1 border-l-4 border-indigo-400/40 pl-6 sm:pl-8 text-left"
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: quotesBaseDelay + i * 0.12,
                    duration: 0.5,
                    type: "spring",
                    stiffness: 200,
                  }}
                >
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600 italic">
                    "{q.text}"
                  </p>
                  <cite className="mt-3 block text-xs sm:text-sm text-slate-400 not-italic">
                    -- {q.author}
                  </cite>
                </motion.blockquote>
              ))}
            </div>
          )}
        </div>
      </div>

    </motion.div>
  );
}
