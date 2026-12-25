import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { ToolsMarquee } from '@/components/ToolsMarquee';
import { FeaturedProjects } from '@/components/FeaturedProjects';
import { LatestWork } from '@/components/LatestWork';
import { ServicesStack } from '@/components/ServicesStack';
import { About } from '@/components/About';
import { Timeline } from '@/components/Timeline';
import { Skills } from '@/components/Skills';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { usePortfolio } from '@/context/PortfolioContext';

export function Home() {
  const { data } = usePortfolio();
  const publishedProjectsCount = data.projects.filter((p) => p.published).length;
  const publishedServicesCount = data.services.filter((s) => s.published).length;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero heroImageUrl={data.profile.hero_image_url} />
        <ToolsMarquee skills={data.skills} />
        <FeaturedProjects projects={data.projects} ownerName={data.profile.name} />
        <LatestWork projects={data.projects} />
        <ServicesStack services={data.services} />
        <About
          aboutImageUrl={data.profile.about_image_url}
          publishedProjectsCount={publishedProjectsCount}
          publishedServicesCount={publishedServicesCount}
        />
        <Timeline experience={data.experience} education={data.education} />
        <Skills skills={data.skills} />
        <Contact settings={data.settings} services={data.services} />
      </main>
      <Footer profile={data.profile} settings={data.settings} />
    </div>
  );
}
