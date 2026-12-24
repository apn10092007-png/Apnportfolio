import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EASE_OUT, VIEWPORT_ONCE } from '@/lib/motion';
import type { Project } from '@/types/portfolio';
import { ProjectPlaceholder } from './PlaceholderMedia';
import { HeadingReveal } from './TextReveal';

interface LatestWorkProps {
  projects: Project[];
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
          className="mb-8 md:mb-10 text-center"
          headingClassName="text-3xl md:text-5xl font-bold text-foreground mb-2 md:mb-4"
          subtitleClassName="text-base md:text-lg text-foreground/70 max-w-3xl mx-auto"
        />

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {displayed.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5, delay: (idx % 2) * 0.08, ease: EASE_OUT }}
              className="group w-full flex flex-col overflow-hidden rounded-[18px] md:rounded-[28px] border border-border bg-card shadow-sm transition-all duration-300 hover:border-primary hover:shadow-xl"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[10/8] md:aspect-[16/10] w-full overflow-hidden border-b border-border/60">
                {project.thumbnail_url ? (
                  <img
                    src={project.thumbnail_url}
                    alt={project.title}
                    className="h-full w-full object-cover transition-[transform,opacity] duration-500 group-hover:scale-105"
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
          viewport={VIEWPORT_ONCE}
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
