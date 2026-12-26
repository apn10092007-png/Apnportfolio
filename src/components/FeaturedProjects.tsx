import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { EASE_OUT, VIEWPORT_CARD, VIEWPORT_REPLAY } from '@/lib/motion';
import type { Project } from '@/types/portfolio';
import { ProjectPlaceholder } from './PlaceholderMedia';
import { HeadingReveal } from './TextReveal';

interface FeaturedProjectsProps {
  projects: Project[];
  ownerName: string;
}

const PWC_FALLBACK = {
  title: 'Pudugai Wellness Center',
  category: 'CLIENT PROJECT',
  description:
    'A wellness center web application with an admin dashboard for managing website content and enquiries.',
  project_url: 'https://pwconline.site/',
  thumbnail_url: null as string | null,
};

export function FeaturedProjects({ projects, ownerName }: FeaturedProjectsProps) {
  // Dynamically read PWC from Supabase/state so admin-uploaded thumbnails reflect automatically.
  // Never displays other projects here and never modifies or deletes them from /work or Supabase.
  const matchedPwc = projects.find(
    (p) =>
      p.published &&
      (p.slug === 'pudugai-wellness-center' ||
        p.project_url.toLowerCase().includes('pwconline.site') ||
        p.title.toLowerCase().includes('pudugai wellness center'))
  );

  const project = {
    title: 'Pudugai Wellness Center',
    category: 'CLIENT PROJECT',
    description:
      'A wellness center web application with an admin dashboard for managing website content and enquiries.',
    project_url: matchedPwc?.project_url || PWC_FALLBACK.project_url,
    thumbnail_url: matchedPwc?.thumbnail_url ?? PWC_FALLBACK.thumbnail_url,
  };

  return (
    <section className="pt-14 sm:pt-20 pb-4 md:pb-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-[220px] bg-background overflow-hidden">
      <div className="mx-auto max-w-7xl flex flex-col items-center">
        {/* Section Heading matching reference (heading reveals before subtitle) */}
        <HeadingReveal
          heading="Client Project"
          subtitle="Real business web application developed for a client."
          className="text-center mb-8 sm:mb-10 md:mb-12"
          headingClassName="text-3xl md:text-5xl font-bold text-foreground mb-2 md:mb-4"
          subtitleClassName="text-base md:text-lg text-foreground/70 max-w-3xl mx-auto"
        />

        {/* Reference-matched asymmetric showcase container */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CARD}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative w-full overflow-hidden rounded-[28px] sm:rounded-[40px] md:rounded-[48px] border border-border/70 bg-card/70 p-5 sm:p-6 md:p-10 shadow-sm"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-transparent"
          />

          <div className="relative z-10 grid gap-8 lg:grid-cols-[auto_1fr] lg:gap-12 items-center">
            {/* Left summary column matching reference proportions */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_REPLAY}
                transition={{ duration: 0.5, ease: EASE_OUT }}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground"
              >
                <Sparkles className="h-3.5 w-3.5 text-skyaccent" />
                {ownerName}
              </motion.span>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_REPLAY}
                transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
                className="mt-5 sm:mt-6 text-[clamp(52px,14vw,72px)] md:text-[clamp(56px,6.5vw,108px)] font-black leading-none text-primary"
              >
                01
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_REPLAY}
                transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT }}
                className="mt-2 text-xl md:text-2xl font-bold text-foreground"
              >
                Client Project
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CARD}
                transition={{ duration: 0.5, delay: 0.2, ease: EASE_OUT }}
                className="w-full sm:w-auto"
              >
                <a
                  href={project.project_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 sm:mt-8 w-full sm:w-fit min-h-[44px] inline-flex items-center justify-center gap-[6px] md:gap-2 rounded-full bg-primary px-[18px] py-[12px] md:px-8 md:py-3 text-sm md:text-base font-medium text-primary-foreground transition-all duration-200 hover:scale-105 hover:bg-primary-hover hover:shadow-lg active:scale-[0.98]"
                >
                  Explore Project
                  <ArrowUpRight className="h-[18px] w-[18px]" />
                </a>
              </motion.div>
            </div>

            {/* Right single featured client project card */}
            <div className="flex w-full justify-center lg:justify-end">
              <motion.a
                href={project.project_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CARD}
                transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
                whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
                className="group relative block w-full max-w-[600px] overflow-hidden rounded-2xl md:rounded-3xl border border-border/70 bg-card min-h-[250px] sm:min-h-0 sm:aspect-[16/10] transition-all duration-300 hover:border-primary hover:shadow-xl will-change-transform"
              >
                {project.thumbnail_url ? (
                  <img
                    src={project.thumbnail_url}
                    alt={`${project.title} – ${project.category} by Aathipriyan R`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full bg-secondary/40 object-contain object-top transition-[transform,opacity] duration-500 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-105">
                    <ProjectPlaceholder
                      title={project.title}
                      category={project.category}
                      variant="landscape"
                      index={0}
                    />
                  </div>
                )}

                {/* Bottom gradient scrim with project meta */}
                <div className="relative h-full min-h-[250px] sm:min-h-0 bg-gradient-to-t from-black/95 via-black/45 to-black/15 flex flex-col justify-between p-4 sm:p-6 md:p-7">
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-full bg-primary px-3.5 py-1 text-[11px] font-semibold tracking-wider uppercase text-primary-foreground">
                      COMPLETED
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur transition-all duration-300 group-hover:scale-110 group-hover:bg-primary">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="text-left max-w-lg">
                    <motion.span
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={VIEWPORT_REPLAY}
                      transition={{ duration: 0.4, delay: 0.14, ease: 'easeOut' }}
                      className="block font-mono text-[11px] uppercase tracking-wider text-skyaccent"
                    >
                      {project.category}
                    </motion.span>
                    <motion.h3
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={VIEWPORT_REPLAY}
                      transition={{ duration: 0.45, delay: 0.2, ease: 'easeOut' }}
                      className="mt-1 text-xl sm:text-2xl md:text-3xl font-bold leading-tight text-white"
                    >
                      {project.title}
                    </motion.h3>
                    <motion.p
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={VIEWPORT_REPLAY}
                      transition={{ duration: 0.45, delay: 0.28, ease: 'easeOut' }}
                      className="mt-2 text-xs sm:text-sm leading-relaxed text-white/80"
                    >
                      {project.description}
                    </motion.p>
                  </div>
                </div>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
