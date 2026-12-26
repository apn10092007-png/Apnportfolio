import { useCallback, useEffect, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowUpRight } from 'lucide-react';
import { EASE_OUT, VIEWPORT_CARD } from '@/lib/motion';
import type { Project } from '@/types/portfolio';
import { ProjectPlaceholder } from './PlaceholderMedia';
import { HeadingReveal } from './TextReveal';

interface LatestWorkProps {
  projects: Project[];
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

interface MobileLatestWorkCarouselProps {
  projects: Project[];
}

/**
 * Reference-matched mobile horizontal slider (Embla Carousel):
 * - loop: true (when 2+ projects), align: 'center', dragFree: false, containScroll: 'trimSnaps'
 * - 85%-width centered slides with ~7.5% peek of previous/next cards on both sides
 * - Spring-animated pill pagination dots (10px inactive / 20px active)
 * - No autoplay; supports natural touch swipe + keyboard navigation
 */
function MobileLatestWorkCarousel({ projects }: MobileLatestWorkCarouselProps) {
  const canLoop = projects.length > 1;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: canLoop,
    align: 'center',
    dragFree: false,
    containScroll: 'trimSnaps',
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index, prefersReducedMotion());
    },
    [emblaApi]
  );

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.reInit({
      loop: canLoop,
      align: 'center',
      dragFree: false,
      containScroll: 'trimSnaps',
    });
  }, [emblaApi, canLoop, projects.length]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!emblaApi || projects.length <= 1) return;
    const jump = prefersReducedMotion();
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      emblaApi.scrollPrev(jump);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      emblaApi.scrollNext(jump);
    } else if (e.key === 'Home') {
      e.preventDefault();
      scrollTo(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      scrollTo(projects.length - 1);
    }
  };

  return (
    <div
      className="w-full pt-[40px] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-2xl"
      role="region"
      aria-roledescription="carousel"
      aria-label="Latest work projects"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex items-stretch">
          {projects.map((project, idx) => (
            <div
              key={project.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${projects.length}: ${project.title}`}
              className="flex-[0_0_85%] max-w-[85%] min-w-0 px-2 sm:px-3"
            >
              <article className="group flex h-full w-full flex-col overflow-hidden rounded-[18px] border border-border bg-card shadow-sm transition-all duration-300 hover:border-primary hover:shadow-xl">
                {/* Thumbnail */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border/60 bg-secondary/40">
                  {project.thumbnail_url ? (
                    <img
                      src={project.thumbnail_url}
                      alt={`${project.title} – ${project.category} by Aathipriyan R`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain object-center transition-[transform,opacity] duration-500 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                      <ProjectPlaceholder
                        title={project.title}
                        category={project.category}
                        variant="landscape"
                        index={idx}
                      />
                    </div>
                  )}
                </div>

                {/* Card content */}
                <div className="flex flex-1 flex-col justify-between px-4 py-4">
                  <div>
                    <div className="flex flex-row items-center justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm sm:text-base font-semibold text-foreground truncate">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm font-normal text-muted-foreground truncate">
                          {project.category}
                        </p>
                      </div>

                      <a
                        href={project.project_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title}`}
                        className="inline-flex shrink-0 items-center justify-center rounded-full border border-foreground/40 p-2.5 text-foreground transition-all duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                      >
                        <ArrowUpRight className="h-4 w-4 shrink-0" />
                      </a>
                    </div>

                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-foreground/70">
                      {project.description}
                    </p>

                    {project.technologies.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-border bg-background/70 px-2.5 py-0.5 font-mono text-[11px] sm:text-xs text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      {/* Reference-matched spring-animated pagination dots */}
      {projects.length > 1 && (
        <div className="mt-6 flex flex-col items-center gap-4">
          <div className="flex items-center justify-center gap-0">
            {projects.map((project, idx) => {
              const isActive = idx === selectedIndex;
              return (
                <button
                  key={`${project.id}-dot`}
                  type="button"
                  onClick={() => scrollTo(idx)}
                  className="flex items-center justify-center p-1.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-label={`Go to slide ${idx + 1}: ${project.title}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <motion.span
                    className={
                      isActive
                        ? 'h-2.5 rounded-full bg-primary'
                        : 'h-2.5 rounded-full bg-muted border border-foreground/20'
                    }
                    animate={{ width: isActive ? 20 : 10, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 16 }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function LatestWork({ projects }: LatestWorkProps) {
  const published = projects.filter((p) => p.published);
  const displayed = published.slice(0, 6);

  if (displayed.length === 0) return null;

  return (
    <section
      id="work"
      className="pt-14 sm:pt-16 md:pt-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-[220px] bg-background overflow-hidden"
    >
      <div className="mx-auto max-w-7xl flex flex-col items-center md:gap-2">
        <HeadingReveal
          heading="Latest Work"
          subtitle="Live client and personal projects designed, built, and deployed"
          className="mb-2 md:mb-10 text-center"
          headingClassName="text-3xl md:text-5xl font-bold text-foreground mb-2 md:mb-4"
          subtitleClassName="text-base md:text-lg text-foreground/70 max-w-3xl mx-auto"
        />

        {/* Mobile horizontal Embla carousel (< md), matching reference */}
        <MobileLatestWorkCarousel projects={displayed} />

        {/* Desktop grid (md+) — preserved unchanged */}
        <div className="hidden md:grid w-full md:grid-cols-2 md:gap-6">
          {displayed.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CARD}
              transition={{ duration: 0.55, delay: (idx % 2) * 0.08, ease: 'easeOut' }}
              className="group w-full flex flex-col overflow-hidden rounded-[18px] md:rounded-[28px] border border-border bg-card shadow-sm transition-all duration-300 hover:border-primary hover:shadow-xl"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border/60 bg-secondary/40">
                {project.thumbnail_url ? (
                  <img
                    src={project.thumbnail_url}
                    alt={`${project.title} – ${project.category} by Aathipriyan R`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain object-center transition-[transform,opacity] duration-500 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                    <ProjectPlaceholder
                      title={project.title}
                      category={project.category}
                      variant="landscape"
                      index={idx}
                    />
                  </div>
                )}
              </div>

              {/* Card footer row matching reference spacing & alignment */}
              <div className="flex flex-1 flex-col justify-between px-4 py-4 md:p-6">
                <div>
                  <div className="flex flex-row items-center justify-between gap-3 sm:gap-4">
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base md:text-lg font-semibold text-foreground truncate">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-normal text-muted-foreground">
                        {project.category}
                      </p>
                    </div>

                    <a
                      href={project.project_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-foreground/40 px-3 py-2 md:px-5 md:py-2.5 text-xs sm:text-sm font-medium text-foreground transition-all duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      View
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-foreground/70">
                    {project.description}
                  </p>

                  {project.technologies.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-border bg-background/70 px-2.5 py-0.5 font-mono text-xs text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View All CTA matching reference */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CARD}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="mt-6 w-full flex justify-center"
        >
          <Link
            to="/work"
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-[6px] md:gap-2 rounded-full bg-primary px-[18px] py-[12px] md:px-8 md:py-3 text-sm md:text-base font-medium text-primary-foreground transition-all duration-200 hover:scale-105 hover:bg-primary-hover hover:shadow-lg"
          >
            View All Projects
            <ArrowUpRight className="h-[18px] w-[18px]" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
