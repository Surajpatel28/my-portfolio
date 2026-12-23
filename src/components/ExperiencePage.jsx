import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const SCAN_SECONDS = 1.6;

// A detection box that locks on as the scan line passes (`at` is 0 to 1 down the page).
const Region = ({ label, at, className = '', children }) => {
  const reduceMotion = useReducedMotion();

  return (
    <div className={`relative w-fit ${className}`}>
      <motion.span
        className="scan-box"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: reduceMotion ? 0 : at * SCAN_SECONDS, duration: 0.28, ease: 'easeOut' }}
      >
        <span className="scan-tag">{label}</span>
      </motion.span>
      {children}
    </div>
  );
};

const ScannedRecord = ({ job }) => {
  const reduceMotion = useReducedMotion();

  return (
    <article className="scan-paper">
      {!reduceMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" aria-hidden="true">
          <motion.div
            className="scan-line"
            initial={{ top: '0%', opacity: 0 }}
            animate={{ top: '100%', opacity: [0, 1, 1, 0] }}
            transition={{
              top: { duration: SCAN_SECONDS, ease: 'linear' },
              opacity: { duration: SCAN_SECONDS, times: [0, 0.05, 0.95, 1] },
            }}
          />
        </div>
      )}

      <Region label="Role" at={0.25}>
        <h2 className="font-display text-2xl text-[var(--text-main)] sm:text-3xl 2xl:text-4xl">{job.role}</h2>
        <p className="mt-2 text-[var(--text-soft)] 2xl:text-lg">
          <span className="font-semibold text-[var(--text-main)]">{job.company}</span>, {job.location}
        </p>
        <p className="mt-1 text-[var(--text-soft)] 2xl:text-lg">{job.period}</p>
      </Region>

      <Region label="Work" at={0.6} className="mt-12">
        <ul className="space-y-2 leading-relaxed text-[var(--text-main)] 2xl:text-lg">
          {job.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </Region>

      <Region label="Tools" at={0.88} className="mt-12">
        <p className="text-[var(--text-soft)] 2xl:text-lg">{job.tech.join(', ')}</p>
      </Region>
    </article>
  );
};

const ExperiencePage = ({ experience }) => (
  <main className="px-4 pb-16 pt-32 sm:px-8 sm:pt-36 2xl:pb-24 2xl:pt-44">
    <div className="mx-auto max-w-3xl 2xl:max-w-4xl">
      <h1 className="font-display text-4xl text-[var(--text-main)] sm:text-5xl 2xl:text-6xl">Experience</h1>
      <div className="mt-8 space-y-10 2xl:mt-10">
        {experience.map((job) => (
          <ScannedRecord key={`${job.company}-${job.period}`} job={job} />
        ))}
      </div>
    </div>
  </main>
);

export default ExperiencePage;
