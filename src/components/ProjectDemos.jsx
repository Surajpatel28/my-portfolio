import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LuCheck, LuPlus, LuX } from 'react-icons/lu';

/* LegalQuery: section text is quoted from the Bharatiya Nyaya Sanhita. */
const LAWS = [
  {
    id: 303,
    name: 'Theft',
  },
  {
    id: 304,
    name: 'Snatching',
    topic: 'Phone snatched',
    question: 'Someone snatched my phone and ran.',
    text: 'Whoever commits snatching, shall be punished with imprisonment of either description for a term which may extend to three years, and shall also be liable to fine.',
  },
  {
    id: 308,
    name: 'Extortion',
    topic: 'Threat for money',
    question: 'A man threatened to hurt me unless I paid.',
    text: 'Whoever intentionally puts any person in fear of any injury to that person, or to any other, and thereby dishonestly induces the person so put in fear to deliver to any person any property [...] commits extortion.',
  },
  {
    id: 318,
    name: 'Cheating',
    topic: 'Fake product',
    question: 'A seller took my money for a fake watch.',
    text: 'Whoever, by deceiving any person, fraudulently or dishonestly induces the person so deceived to deliver any property to any person [...] is said to cheat.',
  },
];

export const LegalDemo = () => {
  const [selected, setSelected] = useState(304);
  const current = LAWS.find((law) => law.id === selected);

  return (
    <div className="flex w-full lg:h-full min-w-0 flex-col">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a problem">
        {LAWS.filter((law) => law.topic).map((law) => (
          <button
            key={law.id}
            type="button"
            aria-pressed={law.id === selected}
            onClick={() => setSelected(law.id)}
            className={`demo-pill ${law.id === selected ? 'bg-[#fde047] text-[#0f172a]' : 'bg-white/10 text-white hover:bg-white/20'}`}
          >
            {law.topic}
          </button>
        ))}
      </div>

      <p className="demo-headline mb-7 mt-7 min-h-[2.3em] text-white">{current.question}</p>

      <div className="demo-sheet mt-auto" aria-live="polite">
        <p className="pb-3 text-sm text-[var(--text-soft)]">Bharatiya Nyaya Sanhita, 2023</p>
        <ul>
          {LAWS.map((law) => {
            const match = law.id === selected;
            return (
              <li key={law.id} className="relative border-t border-[var(--line)] py-2.5">
                {match && (
                  <motion.span
                    layoutId="law-marker"
                    className="absolute -inset-x-3 inset-y-0 bg-[#fde047]"
                    transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                  />
                )}
                <p className={`relative font-semibold ${match ? 'text-[var(--text-main)]' : 'text-[var(--text-soft)]'}`}>
                  <span className="inline-block w-12 tabular-nums">{law.id}</span>
                  {law.name}
                </p>
                {match && <p className="relative mt-1 text-sm leading-relaxed text-[var(--text-main)] sm:pl-12">{law.text}</p>}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

/* Resume Architect AI: adding a skill updates the LaTeX source and the page together. */
const JOB_SKILLS = ['Python', 'FastAPI', 'Docker', 'SQL', 'LangChain'];

export const ResumeDemo = () => {
  const [skills, setSkills] = useState(['Python', 'FastAPI']);
  const complete = skills.length === JOB_SKILLS.length;

  return (
    <div className="flex w-full lg:h-full min-w-0 flex-col">
      <p className="demo-headline text-white" aria-live="polite">
        {complete ? 'Every skill covered.' : `${skills.length} of ${JOB_SKILLS.length} skills matched.`}
      </p>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Skills the job asks for">
        {JOB_SKILLS.map((skill) => {
          const has = skills.includes(skill);
          return (
            <button
              key={skill}
              type="button"
              aria-pressed={has}
              onClick={() => setSkills(has ? skills.filter((item) => item !== skill) : [...skills, skill])}
              className={`demo-pill inline-flex items-center gap-1.5 ${
                has ? 'bg-white text-[#0f172a]' : 'bg-black/20 text-white hover:bg-black/30'
              }`}
            >
              {has ? <LuCheck size={15} aria-hidden="true" /> : <LuPlus size={15} aria-hidden="true" />}
              {skill}
            </button>
          );
        })}
      </div>

      <div className="-mb-6 mt-7 grid flex-1 sm:-mb-9 sm:mt-9 sm:grid-cols-2">
        <div className="rounded-t-lg bg-[#1c1917] p-5 text-[0.8125rem] leading-relaxed text-[#d6d3d1] sm:rounded-tr-none sm:p-7 sm:text-[0.9375rem] sm:leading-loose">
          <code className="block break-words font-mono">
            <span className="text-[#fdba74]">\section</span>
            {'{Experience}'}
            <br />
            <span className="text-[#fdba74]">\item</span> Built REST APIs
            <br />
            <br />
            <span className="text-[#fdba74]">\section</span>
            {'{Skills}'}
            <br />
            <AnimatePresence initial={false}>
              {skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ backgroundColor: 'rgba(253, 186, 116, 0.35)' }}
                  animate={{ backgroundColor: 'rgba(253, 186, 116, 0)' }}
                  transition={{ duration: 1.2 }}
                >
                  {skill}
                  {index < skills.length - 1 ? ', ' : ''}
                </motion.span>
              ))}
            </AnimatePresence>
          </code>
        </div>
        <div className="bg-white p-5 pb-8 text-[var(--text-main)] sm:rounded-tr-lg sm:p-7">
          <p className="font-display text-xl sm:text-3xl">Your Name</p>
          <p className="mt-4 border-b border-[var(--text-main)] pb-1 text-sm font-semibold sm:mt-7 sm:text-base">Experience</p>
          <p className="mt-2 text-sm sm:text-base">Built REST APIs</p>
          <p className="mt-4 border-b border-[var(--text-main)] pb-1 text-sm font-semibold sm:mt-7 sm:text-base">Skills</p>
          <p className="mt-2 text-sm leading-relaxed sm:text-base">
            <AnimatePresence initial={false}>
              {skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ backgroundColor: 'rgba(251, 146, 60, 0.45)' }}
                  animate={{ backgroundColor: 'rgba(251, 146, 60, 0)' }}
                  transition={{ duration: 1.2 }}
                >
                  {skill}
                  {index < skills.length - 1 ? ', ' : ''}
                </motion.span>
              ))}
            </AnimatePresence>
          </p>
        </div>
      </div>
    </div>
  );
};

/* Video Summarization: cut-offs and strategy names match the project's text_summarizer.py. */
const planFor = (minutes) => {
  if (minutes < 10) return { name: 'Direct', parts: 1, text: 'Short enough to summarize in one pass.' };
  if (minutes <= 30) {
    return {
      name: 'Hierarchical',
      parts: Math.min(5, Math.max(2, Math.round(minutes / 6))),
      text: 'Split into sections, summarize each, then combine.',
    };
  }
  return { name: 'Map-Reduce', parts: Math.round(minutes / 5), text: 'Summarize overlapping chunks, then merge them all.' };
};

// A fixed speech-like waveform, cut into pieces as the strategy changes.
const WAVE = Array.from({ length: 72 }, (_, i) =>
  Math.round(14 + 62 * Math.abs(Math.sin(i * 0.31) * Math.cos(i * 0.93 + 0.6)) + 12 * Math.abs(Math.sin(i * 2.4)))
);

export const VideoDemo = () => {
  const [minutes, setMinutes] = useState(24);
  const { name, parts, text } = planFor(minutes);
  const pieces = Array.from({ length: parts }, (_, index) => index);

  return (
    <div className="flex w-full lg:h-full min-w-0 flex-col text-white">
      <div className="flex items-end justify-between gap-4">
        <p className="demo-headline" aria-live="polite">
          {name}
        </p>
        <p className="shrink-0 font-display text-xl tabular-nums sm:text-2xl">{minutes} min</p>
      </div>
      <p className="mt-2 min-h-[3em] text-white/90 sm:min-h-0">{text}</p>

      <input
        type="range"
        min="3"
        max="60"
        value={minutes}
        onChange={(event) => setMinutes(Number(event.target.value))}
        aria-label="Video length in minutes"
        aria-valuetext={`${minutes} minutes, ${name}`}
        className="demo-range mt-5"
        style={{ '--fill': `${((minutes - 3) / 57) * 100}%` }}
      />

      <div className="-mb-6 mt-7 flex flex-1 flex-col sm:-mb-9" aria-hidden="true">
        <div className="flex min-h-[6rem] flex-1 gap-1 sm:gap-1.5">
          {pieces.map((piece) => (
            <div key={piece} className="flex min-w-0 flex-1 items-center justify-evenly overflow-hidden rounded bg-white/[0.14]">
              {WAVE.slice(Math.round((piece * WAVE.length) / parts), Math.round(((piece + 1) * WAVE.length) / parts)).map(
                (height, bar) => (
                  <span key={bar} className="w-[2px] rounded-full bg-white sm:w-[3px]" style={{ height: `${height}%` }} />
                )
              )}
            </div>
          ))}
        </div>
        <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="block h-20 w-full sm:h-24">
          {pieces.map((piece) => {
            const x = ((piece + 0.5) / parts) * 100;
            return (
              <path
                key={`${parts}-${piece}`}
                d={`M${x} 1 C${x} 18 50 12 50 30`}
                fill="none"
                stroke="#93c5fd"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>
        <div className="mx-auto w-full max-w-[19rem] rounded-t-lg bg-white p-5 pb-8 text-[var(--text-main)]">
          <p className="font-semibold">Summary</p>
          <span className="mt-3 block h-2 rounded-full bg-[#cbd5e1]" />
          <span className="mt-2 block h-2 rounded-full bg-[#cbd5e1]" />
          <span className="mt-2 block h-2 w-2/3 rounded-full bg-[#cbd5e1]" />
        </div>
      </div>
    </div>
  );
};

/* Sentiment: predictions and confidence are the fine-tuned BERT output saved in the project notebook. */
const HEADLINES = [
  {
    text: 'Spotify announces plans to cut 17% of its workforce to reduce costs and improve efficiency.',
    answer: 'Negative',
    model: 'Negative',
    confidence: 45,
  },
  {
    text: 'NVIDIA reports record revenue of $18.1 billion, up 206% from a year ago, beating analyst expectations.',
    answer: 'Positive',
    model: 'Positive',
    confidence: 95,
  },
  {
    text: 'Regulators fined the bank $150 million for failing to monitor illicit trading activities.',
    answer: 'Negative',
    model: 'Negative',
    confidence: 73,
  },
  {
    text: 'The Federal Reserve kept its benchmark interest rate unchanged in the range of 5.25% to 5.50%.',
    answer: 'Neutral',
    model: 'Neutral',
    confidence: 93,
  },
  {
    text: "The company's operating loss narrowed significantly to $5 million compared to $20 million last year.",
    answer: 'Positive',
    model: 'Negative',
    confidence: 76,
  },
];
const LABELS = ['Negative', 'Neutral', 'Positive'];

const Verdict = ({ who, call, right }) => (
  <div className="flex items-center justify-between gap-3 border-t border-[#0f172a]/25 py-3">
    <p>
      <span className="font-semibold">{who}</span> said {call}
    </p>
    <span className="inline-flex shrink-0 items-center gap-1.5 font-semibold">
      {right ? <LuCheck size={18} aria-hidden="true" /> : <LuX size={18} aria-hidden="true" />}
      {right ? 'Right' : 'Wrong'}
    </span>
  </div>
);

export const SentimentDemo = () => {
  const [guesses, setGuesses] = useState([]);
  const [round, setRound] = useState(0);
  const headline = HEADLINES[round];
  const guess = guesses[round];
  const finished = round === HEADLINES.length;
  const myScore = HEADLINES.filter((item, index) => guesses[index] === item.answer).length;
  const modelScore = HEADLINES.filter((item) => item.model === item.answer).length;

  if (finished) {
    let result = 'It was a draw.';
    if (myScore > modelScore) result = 'You beat my model.';
    if (myScore < modelScore) result = 'My model wins this one.';
    return (
      <div className="flex w-full lg:h-full min-w-0 flex-col text-[#0f172a]" aria-live="polite">
        <p className="demo-headline">{result}</p>
        <div className="my-auto grid grid-cols-2 gap-4 py-8">
          {[
            ['You', myScore],
            ['BERT', modelScore],
          ].map(([who, score]) => (
            <div key={who}>
              <p className="font-display text-[5.5rem] leading-none tabular-nums sm:text-[9rem]">{score}</p>
              <p className="mt-2 text-lg font-semibold">{who}</p>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setGuesses([]);
            setRound(0);
          }}
          className="demo-choice bg-[#0f172a] text-white"
        >
          Play again
        </button>
      </div>
    );
  }

  return (
    <div className="flex w-full lg:h-full min-w-0 flex-col text-[#0f172a]">
      <div className="flex justify-between gap-4 font-semibold">
        <p>Can you beat my model?</p>
        <p className="shrink-0 tabular-nums">
          {round + 1} of {HEADLINES.length}
        </p>
      </div>
      <p className="demo-headline my-auto py-7">{headline.text}</p>

      <div className="flex min-h-[10.5rem] flex-col justify-end" aria-live="polite">
        {guess ? (
          <>
            <Verdict who="You" call={guess.toLowerCase()} right={guess === headline.answer} />
            <Verdict
              who="BERT"
              call={`${headline.model.toLowerCase()}, ${headline.confidence}% sure`}
              right={headline.model === headline.answer}
            />
            <button type="button" onClick={() => setRound(round + 1)} className="demo-choice mt-2 bg-[#0f172a] text-white">
              {round === HEADLINES.length - 1 ? 'See the score' : 'Next headline'}
            </button>
          </>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            {LABELS.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => setGuesses([...guesses, label])}
                className="demo-choice border-2 border-[#0f172a] hover:bg-[#0f172a] hover:text-white"
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
