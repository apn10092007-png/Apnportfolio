import { useEffect, useRef, useState } from 'react';
import type { Skill } from '@/types/portfolio';
import { TechBrandIcon } from './TechBrandIcons';

interface ToolsMarqueeProps {
  skills: Skill[];
}

const SPEED_PX_PER_SEC = 60; // Matches reference constant 60 px/s linear speed

export function ToolsMarquee({ skills }: ToolsMarqueeProps) {
  const items = skills.filter((s) => s.published && s.show_in_marquee);
  const trackRef = useRef<HTMLDivElement>(null);
  const [durationSec, setDurationSec] = useState(32);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || items.length === 0) return;

    const measure = () => {
      const halfWidth = el.scrollWidth / 2;
      if (halfWidth > 0) {
        setDurationSec(halfWidth / SPEED_PX_PER_SEC);
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [items.length]);

  if (items.length === 0) return null;

  // Duplicate list once for seamless infinite scroll loop
  const track = [...items, ...items];

  return (
    <section
      aria-label="Technologies and AI tools"
      className="relative mt-[32px] sm:mt-[40px] md:mt-[60px] md:mb-[40px] px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-[220px] bg-background overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto overflow-hidden">
        {/* Left/Right edge fade masks matching reference */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-12 md:w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-12 md:w-24 bg-gradient-to-l from-background to-transparent" />

        <div className="marquee-wrapper overflow-hidden">
          <div
            ref={trackRef}
            className="marquee-track flex w-max animate-marquee items-stretch gap-3 sm:gap-4 md:gap-6 pr-3 sm:pr-4 md:pr-6 py-2 will-change-transform"
            style={{ animationDuration: `${durationSec.toFixed(2)}s` }}
          >
            {track.map((skill, idx) => (
              <div
                key={`${skill.id}-${idx}`}
                className="flex shrink-0 min-w-[82px] sm:min-w-[88px] md:min-w-[126px] flex-col items-center justify-center text-center rounded-[18px] sm:rounded-[20px] md:rounded-[30px] border border-border bg-card px-2.5 py-2.5 sm:px-3 sm:py-3 md:px-4 md:py-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
              >
                <div className="mb-2 flex h-[28px] w-[28px] md:h-[48px] md:w-[48px] items-center justify-center">
                  <TechBrandIcon
                    name={skill.name}
                    category={skill.category}
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="text-xs md:text-sm font-normal text-foreground whitespace-nowrap">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
