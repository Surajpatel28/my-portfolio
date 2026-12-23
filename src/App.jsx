import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { LuGithub, LuLinkedin, LuMail } from 'react-icons/lu';
import { BsTwitterX } from 'react-icons/bs';
import { SOCIAL_LINKS, PERSONAL_INFO } from './constants/socialLinks';
import Nav from './components/Nav';
import ExperiencePage from './components/ExperiencePage';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
];

// Pages live in the URL hash so they can be linked to and the back button works.
const pageFromHash = () => {
  const id = window.location.hash.slice(1);
  return NAV_ITEMS.some((item) => item.id === id) ? id : 'home';
};

const App = () => {
  const [currentPage, setCurrentPage] = useState(pageFromHash);

  useEffect(() => {
    const syncPage = () => setCurrentPage(pageFromHash());
    window.addEventListener('hashchange', syncPage);
    return () => window.removeEventListener('hashchange', syncPage);
  }, []);

  useEffect(() => {
    const { label } = NAV_ITEMS.find((item) => item.id === currentPage);
    document.title = currentPage === 'home' ? 'Suraj Patel - Portfolio' : `${label} - Suraj Patel`;
  }, [currentPage]);

  const projects = [
    {
      title: 'LegalQuery',
      year: '2026',
      description:
        "AI legal assistant with semantic retrieval and grounded answers for India's Bharatiya Nyaya Sanhita (BNS).",
      tech: ['Python', 'LangChain', 'Groq API', 'Qdrant Cloud', 'Streamlit'],
      githubLink: `${SOCIAL_LINKS.github}/Legal-Query`,
      demoLink: null,
    },
    {
      title: 'Resume Architect AI',
      year: '2026',
      description:
        'Compares a resume with a job description, finds skill gaps, and rewrites it in a LaTeX editor with live PDF preview.',
      tech: ['Python', 'FastAPI', 'LangChain', 'Next.js', 'Docker'],
      githubLink: `${SOCIAL_LINKS.github}/Resume-Review-Agent`,
      demoLink: null,
    },
    {
      title: 'Video Summarization',
      year: '2026',
      description:
        'Turns YouTube links or uploaded videos into short summaries, choosing a different strategy for short, medium and long videos.',
      tech: ['Python', 'Whisper', 'Qwen', 'llama.cpp', 'Streamlit'],
      githubLink: `${SOCIAL_LINKS.github}/Video-Summarization`,
      demoLink: null,
    },
    {
      title: 'Sentiment Analysis Financial News',
      year: '2024',
      description:
        'Compares TF-IDF with Logistic Regression, Bi-LSTM, and fine-tuned BERT on 4,845 financial news headlines.',
      tech: ['Python', 'PyTorch', 'BERT', 'LSTM', 'Transformers', 'Streamlit'],
      githubLink: `${SOCIAL_LINKS.github}/Sentiment-Analysis-Financial-News`,
      demoLink: 'https://sentiment-analysis-financial-news-by-suraj.streamlit.app/',
    },
  ];

  const experience = [
    {
      role: 'Data Science Intern',
      company: 'Bajaj Finserv Health Limited',
      location: 'Pune, India',
      period: 'Jul 2026 - Present',
      highlights: [
        'Built a forgery detection API for healthcare invoices and prescriptions.',
        'Deployed a pipeline that spots synthetic documents in claims.',
        'Added checks for AI-generated files.',
      ],
      tech: ['Python', 'FastAPI', 'OpenCV', 'YOLO', 'DINOv2'],
    },
  ];

  const pageVariants = {
    initial: { opacity: 0, y: 18, scale: 0.97, filter: 'blur(14px)' },
    animate: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition: { duration: 0.4, ease: 'easeOut' } },
    exit: { opacity: 0, y: -10, scale: 1.02, filter: 'blur(14px)', transition: { duration: 0.2, ease: 'easeIn' } },
  };

  const HomePage = () => {
    const [firstName, ...rest] = PERSONAL_INFO.name.split(' ');
    const lastName = rest.join(' ');
    const [cursorOffset, setCursorOffset] = useState({ x: 0, y: 0 });
    const waveformBars = useMemo(() => Array.from({ length: 56 }, (_, i) => i), []);

    const handleHeroMouseMove = (event) => {
      const bounds = event.currentTarget.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;

      setCursorOffset({
        x: Math.max(-1, Math.min(1, x * 2)),
        y: Math.max(-1, Math.min(1, y * 2)),
      });
    };

    const handleHeroMouseLeave = () => {
      setCursorOffset({ x: 0, y: 0 });
    };

    const waveBoost = Math.abs(cursorOffset.x) * 0.55 + Math.abs(cursorOffset.y) * 0.45;

    return (
      <main className="px-4 pb-16 pt-28 sm:px-8 sm:pt-32 2xl:pb-24 2xl:pt-40">
        <div className="mx-auto w-full max-w-6xl 2xl:max-w-[92rem]">
          <motion.section
            className="hero-dual mx-auto max-w-5xl space-y-6 text-center 2xl:max-w-6xl 2xl:space-y-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            onMouseMove={handleHeroMouseMove}
            onMouseLeave={handleHeroMouseLeave}
          >
            <div className="hero-headline-stack">
              <motion.div
                className="hero-ghost"
                animate={{ x: cursorOffset.x * 16, y: cursorOffset.y * 12 }}
                transition={{ type: 'spring', stiffness: 110, damping: 22 }}
              >
                {PERSONAL_INFO.name.toUpperCase()}
              </motion.div>

              <motion.h1
                className="hero-title font-display text-5xl leading-[0.95] text-[var(--text-main)] sm:text-6xl lg:text-7xl 2xl:text-[6.25rem]"
                animate={{ x: cursorOffset.x * -8, y: cursorOffset.y * -6 }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              >
                {firstName}
                <span className="text-[var(--text-soft)]"> {lastName}</span>
              </motion.h1>
            </div>

            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[var(--text-soft)] 2xl:max-w-3xl 2xl:text-xl">
              I build practical AI and ML products and take them from model to production, with reliable backend systems and clean interfaces. Currently working as a Data Science Intern on computer vision for document fraud detection, while also building LLM applications with retrieval and evaluation.
            </p>

            <div className="waveform-wrap" aria-hidden="true">
              {waveformBars.map((bar) => {
                const base = 9 + ((bar * 7) % 20);
                const duration = 1.1 + (bar % 8) * 0.08;
                const extra = waveBoost * (6 + (bar % 5));

                return (
                  <motion.span
                    key={bar}
                    className="wave-bar"
                    animate={{
                      height: [base, base + extra, base + 2, base + extra * 0.7, base],
                      opacity: [0.35, 0.85, 0.5, 0.8, 0.35],
                    }}
                    transition={{
                      duration,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: (bar % 9) * 0.06,
                    }}
                  />
                );
              })}
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="#projects"
                className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-white transition hover:opacity-90 2xl:px-8 2xl:py-4 2xl:text-base"
              >
                View Projects
              </a>
              <a
                href={SOCIAL_LINKS.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[var(--line)] bg-[var(--panel)] px-6 py-3 text-sm text-[var(--text-main)] transition hover:border-[var(--accent)] 2xl:px-8 2xl:py-4 2xl:text-base"
              >
                Resume
              </a>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[var(--line)] bg-[var(--panel)] px-6 py-3 text-sm text-[var(--text-main)] transition hover:border-[var(--accent)] 2xl:px-8 2xl:py-4 2xl:text-base"
              >
                GitHub
              </a>
            </div>

            <div className="flex justify-center gap-3 pt-2 2xl:gap-4 2xl:pt-3">
              <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="social-link 2xl:h-12 2xl:w-12" aria-label="GitHub">
                <LuGithub size={19} />
              </a>
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="social-link 2xl:h-12 2xl:w-12" aria-label="LinkedIn">
                <LuLinkedin size={19} />
              </a>
              <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer" className="social-link 2xl:h-12 2xl:w-12" aria-label="X">
                <BsTwitterX size={16} />
              </a>
              <a href={SOCIAL_LINKS.email} className="social-link 2xl:h-12 2xl:w-12" aria-label="Email">
                <LuMail size={19} />
              </a>
            </div>
          </motion.section>
        </div>
      </main>
    );
  };

  const ProjectCard = ({ project }) => {
    return (
      <article className="card">
        <p className="text-sm text-[var(--text-soft)] 2xl:text-base">{project.year}</p>
        <h3 className="mt-2 text-2xl font-semibold text-[var(--text-main)] 2xl:mt-3 2xl:text-3xl">{project.title}</h3>
        <p className="mt-3 leading-relaxed text-[var(--text-soft)] 2xl:mt-4 2xl:text-lg">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3 2xl:mt-7 2xl:gap-4">
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[var(--line)] px-4 py-2 text-sm text-[var(--text-main)] transition hover:border-[var(--accent)] 2xl:px-5 2xl:py-3 2xl:text-base"
          >
            Source
          </a>
          {project.demoLink && (
            <a
              href={project.demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm text-white transition hover:opacity-90 2xl:px-5 2xl:py-3 2xl:text-base"
            >
              Demo
            </a>
          )}
        </div>
      </article>
    );
  };

  const ProjectsPage = () => (
    <main className="px-4 pb-16 pt-28 sm:px-8 sm:pt-32 2xl:pb-24 2xl:pt-40">
      <div className="mx-auto max-w-6xl 2xl:max-w-[92rem]">
        <motion.h1
          className="font-display text-4xl text-[var(--text-main)] sm:text-5xl 2xl:text-6xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          Projects
        </motion.h1>

        <motion.p
          className="mt-4 max-w-3xl text-[var(--text-soft)] 2xl:mt-5 2xl:max-w-4xl 2xl:text-lg"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06 }}
        >
          Selected work in LLM applications, retrieval, speech, and NLP.
        </motion.p>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 2xl:mt-12 2xl:gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </main>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip antialiased">
        <Nav items={NAV_ITEMS} activeId={currentPage} />
        <AnimatePresence exitBeforeEnter onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
          <motion.div key={currentPage} variants={pageVariants} initial="initial" animate="animate" exit="exit">
            {currentPage === 'home' && <HomePage />}
            {currentPage === 'experience' && <ExperiencePage experience={experience} />}
            {currentPage === 'projects' && <ProjectsPage />}
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
};

export default App;
