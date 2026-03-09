import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { BeamsBackground } from "./components/ui/beams-background";
import Slide from "./components/Slide";
import { slides } from "./data/slides";

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const navigate = (newDirection: number) => {
    const nextSlide = currentSlide + newDirection;
    if (nextSlide >= 0 && nextSlide < slides.length) {
      setDirection(newDirection);
      setCurrentSlide(nextSlide);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") {
      navigate(1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      navigate(-1);
    }
  };

  return (
    <BeamsBackground intensity="medium" className="outline-none" >
      <div
        className="relative h-full w-full outline-none"
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <Slide
            key={currentSlide}
            slide={slides[currentSlide]}
            direction={direction}
          />
        </AnimatePresence>

        {/* Controls */}
        <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            disabled={currentSlide === 0}
            className="group relative rounded-2xl bg-white/80 px-8 py-3 text-sm font-medium text-slate-600 shadow-lg shadow-indigo-500/10 backdrop-blur-md border border-white/60 transition-all duration-200 hover:bg-white hover:shadow-xl hover:shadow-indigo-500/20 hover:scale-110 hover:-translate-y-0.5 hover:text-indigo-600 active:scale-95 active:shadow-md disabled:opacity-25 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:translate-y-0 disabled:hover:shadow-lg"
          >
            Prev
          </button>
          <span className="min-w-[50px] text-center text-sm font-medium text-slate-400">
            {currentSlide + 1} / {slides.length}
          </span>
          <button
            onClick={() => navigate(1)}
            disabled={currentSlide === slides.length - 1}
            className="group relative rounded-2xl bg-indigo-500 px-8 py-3 text-sm font-medium text-white shadow-lg shadow-indigo-500/30 backdrop-blur-md transition-all duration-200 hover:bg-indigo-600 hover:shadow-xl hover:shadow-indigo-500/40 hover:scale-110 hover:-translate-y-0.5 active:scale-95 active:shadow-md disabled:opacity-25 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:translate-y-0 disabled:hover:shadow-lg"
          >
            Next
          </button>
        </div>

        {/* Progress bar */}
        <div className="fixed top-0 left-0 z-50 h-1 w-full bg-slate-200/50">
          <div
            className="h-full bg-indigo-400/60 transition-all duration-300 ease-out"
            style={{
              width: `${((currentSlide + 1) / slides.length) * 100}%`,
            }}
          />
        </div>
      </div>
    </BeamsBackground>
  );
}

export default App;
