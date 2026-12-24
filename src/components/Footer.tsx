import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Instagram, Linkedin, Mail, Youtube } from 'lucide-react';
import { EASE_OUT, VIEWPORT_ONCE, VIEWPORT_REPLAY } from '@/lib/motion';
import type { Profile, SiteSettings } from '@/types/portfolio';

interface FooterProps {
  profile: Profile;
  settings: SiteSettings;
}

export function Footer({ profile, settings }: FooterProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleHash = (hash: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Only show social icons for URLs that have actually been configured (never invent URLs)
  const socialLinks = [
    { label: 'GitHub', href: settings.github_url, icon: Github },
    { label: 'LinkedIn', href: settings.linkedin_url, icon: Linkedin },
    { label: 'Instagram', href: settings.instagram_url, icon: Instagram },
    { label: 'YouTube', href: settings.youtube_url, icon: Youtube },
  ].filter((item) => Boolean(item.href && item.href.trim().startsWith('http')));

  return (
    <footer className="w-full bg-primary text-primary-foreground overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.6, ease: EASE_OUT }}
        className="mx-auto max-w-7xl px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-[220px] py-10 md:py-12 flex flex-col gap-8 md:gap-12"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-16">
          {/* Left: Brand & Nav matching reference (staggered reveal) */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_REPLAY}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="text-2xl md:text-5xl font-bold tracking-tight"
            >
              {profile.name}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_REPLAY}
              transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
              className="mt-1.5 text-sm md:text-base font-medium text-primary-foreground/85"
            >
              {settings.footer_tagline || 'Full Stack Developer'}
            </motion.p>

            <motion.nav
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_REPLAY}
              transition={{ duration: 0.5, delay: 0.18, ease: 'easeOut' }}
              aria-label="Footer"
              className="mt-6 flex flex-wrap items-center gap-4 md:gap-6 text-sm md:text-base font-medium"
            >
              <Link
                to="/"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-primary-foreground/90 transition-colors hover:text-white hover:underline underline-offset-4"
              >
                Home
              </Link>
              <Link
                to="/work"
                className="text-primary-foreground/90 transition-colors hover:text-white hover:underline underline-offset-4"
              >
                Work
              </Link>
              <button
                type="button"
                onClick={() => handleHash('#about')}
                className="text-primary-foreground/90 transition-colors hover:text-white hover:underline underline-offset-4"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => handleHash('#contact')}
                className="text-primary-foreground/90 transition-colors hover:text-white hover:underline underline-offset-4"
              >
                Contact
              </button>
            </motion.nav>
          </div>

          {/* Right: CTA & Social icons matching reference */}
          <div className="w-full md:w-auto flex flex-col md:items-end gap-5">
            <Link
              to="/work"
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1 md:gap-2 self-start md:self-auto rounded-full border border-white/40 bg-card text-card-foreground px-5 md:px-8 py-3 text-sm md:text-base font-medium transition hover:shadow-lg motion-safe:hover:scale-105"
            >
              View Work
              <ArrowUpRight className="h-[18px] w-[18px]" />
            </Link>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex p-3 items-center justify-center rounded-full border border-white/40 bg-card text-card-foreground transition hover:shadow-lg motion-safe:hover:scale-105"
                  >
                    <Icon className="h-5 w-5 md:h-6 md:w-6" />
                  </a>
                );
              })}

              <a
                href={`mailto:${settings.email}`}
                aria-label="Email"
                className="flex p-3 items-center justify-center rounded-full border border-white/40 bg-card text-card-foreground transition hover:shadow-lg motion-safe:hover:scale-105"
              >
                <Mail className="h-5 w-5 md:h-6 md:w-6" />
              </a>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_REPLAY}
          transition={{ duration: 0.5, delay: 0.22, ease: 'easeOut' }}
          className="flex flex-col md:flex-row justify-between items-start gap-4 pt-8 border-t border-white/30 text-sm text-primary-foreground/90"
        >
          <a
            href={`mailto:${settings.email}`}
            className="font-medium hover:text-white transition-colors break-all"
          >
            {settings.email}
          </a>
          <p className="break-words">{settings.copyright_text || `All rights reserved ⋅ Built by ${profile.name}`}</p>
        </motion.div>
      </motion.div>
    </footer>
  );
}
