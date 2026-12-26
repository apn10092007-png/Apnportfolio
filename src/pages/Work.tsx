import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Search } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ProjectPlaceholder } from '@/components/PlaceholderMedia';
import { usePortfolio } from '@/context/PortfolioContext';
import { VIEWPORT_CARD } from '@/lib/motion';
import { HeadingReveal } from '@/components/TextReveal';

export function Work() {
  const { data, loading } = usePortfolio();

  // Route-specific SEO metadata for /work (restores previous head tags on unmount)
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Projects & Work | Aathipriyan R – Full Stack Developer';

    let descTag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const createdDesc = !descTag;
    const prevDesc = descTag?.getAttribute('content') ?? null;
    if (!descTag) {
      descTag = document.createElement('meta');
      descTag.setAttribute('name', 'description');
      document.head.appendChild(descTag);
    }
    descTag.setAttribute(
      'content',
      'Explore web applications designed, built, and deployed by Aathipriyan R, a Full Stack Developer and Freelance Web Developer.'
    );

    let canonicalTag = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const createdCanonical = !canonicalTag;
    const prevCanonical = canonicalTag?.getAttribute('href') ?? null;
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', 'https://www.aathipriyan.in/work');

    return () => {
      document.title = prevTitle;
      if (createdDesc) {
        descTag?.remove();
      } else if (prevDesc !== null) {
        descTag?.setAttribute('content', prevDesc);
      } else {
        descTag?.removeAttribute('content');
      }
      if (createdCanonical) {
        canonicalTag?.remove();
      } else if (prevCanonical !== null) {
        canonicalTag?.setAttribute('href', prevCanonical);
      } else {
        canonicalTag?.removeAttribute('href');
      }
    };
  }, []);
  const publishedProjects = useMemo(
    () => data.projects.filter((p) => p.published),
    [data.projects]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(publishedProjects.map((p) => p.category)));
    return ['All', ...unique];
  }, [publishedProjects]);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return publishedProjects.filter((project) => {
      const matchesCat =
        selectedCategory === 'All' || project.category === selectedCategory;
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [publishedProjects, selectedCategory, search]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 pt-[104px] sm:pt-[115px] md:pt-[140px] pb-16 sm:pb-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-[220px]">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs sm:text-sm font-medium text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <HeadingReveal
              as="h1"
              heading="My Work"
              subtitle="Explore my full stack developer portfolio — client and personal web applications built with React.js, Next.js, and Supabase."
              headingClassName="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground"
              subtitleClassName="mt-3 max-w-xl text-sm sm:text-base text-muted-foreground"
            />

            {/* Search bar */}
            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects..."
                aria-label="Search projects"
                className="w-full min-w-0 rounded-full border border-border bg-card pl-10 pr-4 py-2.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          {/* Category filter pills */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                      : 'border-border bg-card text-foreground/80 hover:border-primary/50 hover:text-primary'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Projects Grid */}
          {loading ? (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-[360px] animate-pulse rounded-[28px] border border-border bg-card"
                />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="mt-12 rounded-[32px] border border-border bg-card p-12 text-center">
              <p className="text-lg font-bold text-foreground">No matching projects found</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Try another category filter or clear your search term.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearch('');
                }}
                className="mt-5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((project, idx) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CARD}
                  transition={{ duration: 0.5, delay: (idx % 3) * 0.08, ease: 'easeOut' }}
                  whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
                  className="group flex flex-col overflow-hidden rounded-[22px] sm:rounded-[28px] border border-border bg-card transition-all duration-300 hover:border-primary-hover/70 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border/60 bg-secondary/40">
                    {project.thumbnail_url ? (
                      <img
                        src={project.thumbnail_url}
                        alt={`${project.title} – ${project.category} by Aathipriyan R`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain object-center transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <ProjectPlaceholder
                        title={project.title}
                        category={project.category}
                        index={idx}
                      />
                    )}
                    {project.featured && (
                      <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold text-primary-foreground shadow">
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
                    <div>
                      <span className="inline-block rounded-full bg-accent px-3 py-1 font-mono text-[11px] font-medium text-primary dark:text-accent-foreground">
                        {project.category}
                      </span>
                      <h2 className="mt-3 text-xl font-bold tracking-tight text-foreground">
                        {project.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>

                      {project.technologies.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-border bg-background/70 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-xs text-muted-foreground">
                        {project.project_url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                      </span>
                      <a
                        href={project.project_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 min-h-[36px] sm:min-h-0 items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
                      >
                        Visit
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer profile={data.profile} settings={data.settings} />
    </div>
  );
}
