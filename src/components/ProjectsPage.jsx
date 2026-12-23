import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LegalDemo, ResumeDemo, SentimentDemo, VideoDemo } from './ProjectDemos';

const STAGES = {
  legal: { color: '#14532d', Demo: LegalDemo },
  resume: { color: '#c2410c', Demo: ResumeDemo },
  video: { color: '#1e40af', Demo: VideoDemo },
  sentiment: { color: '#fbbf24', Demo: SentimentDemo },
};

const useIsDesktop = () => {
  const query = '(min-width: 1024px)';
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return matches;
};

const ProjectDetails = ({ project }) => (
  <>
    <p className="leading-relaxed text-[var(--text-main)] [text-wrap:pretty] 2xl:text-lg">{project.description}</p>
    <p className="mt-2 text-sm text-[var(--text-soft)] 2xl:text-base">{project.tech.join(', ')}</p>
    <div className="mt-3 flex gap-5">
      {[
        ['Source', project.githubLink],
        ['Live app', project.demoLink],
      ]
        .filter(([, href]) => href)
        .map(([label, href]) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label}: ${project.title}`}
            className="py-1 font-semibold text-[var(--accent)] underline decoration-2 underline-offset-4 hover:text-[var(--text-main)] 2xl:text-lg"
          >
            {label}
          </a>
        ))}
    </div>
  </>
);

const Showcase = ({ projects }) => {
  const [activeId, setActiveId] = useState(projects[0].id);
  const active = projects.find((project) => project.id === activeId);
  const { color, Demo } = STAGES[activeId];

  return (
    <div className="grid grid-cols-[minmax(0,21rem)_minmax(0,1fr)] gap-12 2xl:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] 2xl:gap-16">
      <div>
        <h1 className="font-display text-5xl text-[var(--text-main)] 2xl:text-6xl">Projects</h1>
        <ul className="mt-8">
          {projects.map((project) => {
            const isActive = project.id === activeId;
            return (
              <li key={project.id}>
                <h2>
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setActiveId(project.id)}
                    className={`w-full py-2 text-left font-display text-2xl font-medium leading-tight transition-colors 2xl:text-3xl ${
                      isActive ? 'text-[var(--text-main)]' : 'text-[#8a8379] hover:text-[var(--accent)]'
                    }`}
                  >
                    {project.title}
                  </button>
                </h2>
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      className="overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                    >
                      <div className="pb-5 pt-1">
                        <ProjectDetails project={project} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>

      <section
        aria-label={`Try ${active.title}`}
        className="demo-stage h-[clamp(35.5rem,calc(100vh-13rem),42rem)]"
        style={{ backgroundColor: color }}
      >
        <AnimatePresence exitBeforeEnter initial={false}>
          <motion.div
            key={activeId}
            className="h-full"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <Demo />
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
};

const Stacked = ({ projects }) => (
  <>
    <h1 className="font-display text-4xl text-[var(--text-main)] sm:text-5xl">Projects</h1>
    <div className="mt-8 space-y-16">
      {projects.map((project) => {
        const { color, Demo } = STAGES[project.id];
        return (
          <article key={project.id}>
            <h2 className="font-display text-2xl font-medium text-[var(--text-main)] sm:text-3xl">{project.title}</h2>
            <div className="mt-2">
              <ProjectDetails project={project} />
            </div>
            <section
              aria-label={`Try ${project.title}`}
              className="demo-stage mt-5 flex min-h-[32rem]"
              style={{ backgroundColor: color }}
            >
              <Demo />
            </section>
          </article>
        );
      })}
    </div>
  </>
);

const ProjectsPage = ({ projects }) => {
  const isDesktop = useIsDesktop();

  return (
    <main className="px-4 pb-16 pt-32 sm:px-8 sm:pt-36 2xl:pb-24 2xl:pt-44">
      <div className="mx-auto max-w-6xl 2xl:max-w-[88rem]">
        {isDesktop ? <Showcase projects={projects} /> : <Stacked projects={projects} />}
      </div>
    </main>
  );
};

export default ProjectsPage;
