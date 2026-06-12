import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { HERO_SLIDES } from '../utils/images';

const HeroCarousel = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index) => setActive(index);
  const prev = () => setActive((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const next = () => setActive((i) => (i + 1) % HERO_SLIDES.length);

  const slide = HERO_SLIDES[active];

  return (
    <section className="relative w-full bg-gray-100" aria-label="Promotional banners">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 py-3 md:py-4">
        <div className="relative rounded-lg overflow-hidden shadow-lg min-h-[200px] sm:min-h-[280px] md:min-h-[360px]">
          {/* Slides */}
          {HERO_SLIDES.map((s, i) => (
            <div
              key={s.id}
              className={`absolute inset-0 transition-opacity duration-700 ${i === active ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
              aria-hidden={i !== active}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${s.bg}`} />
              <img
                src={s.image}
                alt=""
                className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-40"
                loading={i === 0 ? 'eager' : 'lazy'}
              />
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between h-full min-h-[200px] sm:min-h-[280px] md:min-h-[360px] px-6 md:px-12 py-8">
                <div className="text-white text-center md:text-left max-w-lg">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold drop-shadow-md">{s.title}</h2>
                  <p className="mt-2 text-sm sm:text-base md:text-lg text-white/90">{s.subtitle}</p>
                  <Link
                    to={s.link}
                    className="mt-4 inline-block bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold py-2.5 px-6 rounded-sm shadow-md transition"
                    aria-label={`${s.cta} - ${s.title}`}
                  >
                    {s.cta}
                  </Link>
                </div>
                <div className="hidden md:block w-80 h-48 lg:w-96 lg:h-56 rounded-lg overflow-hidden shadow-2xl mt-4 md:mt-0">
                  <img src={s.image} alt={s.title} className="w-full h-full object-cover" loading="lazy" />
                </div>
              </div>
            </div>
          ))}

          {/* Controls */}
          <button
            type="button"
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 p-2 bg-white/90 hover:bg-white rounded-full shadow-md text-gray-800"
            aria-label="Previous slide"
          >
            <FiChevronLeft size={22} />
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 p-2 bg-white/90 hover:bg-white rounded-full shadow-md text-gray-800"
            aria-label="Next slide"
          >
            <FiChevronRight size={22} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                className={`w-2.5 h-2.5 rounded-full transition ${i === active ? 'bg-yellow-400 w-6' : 'bg-white/70'}`}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === active}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
