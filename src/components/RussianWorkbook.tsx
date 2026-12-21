"use client";
import {useMemo, useState} from "react";
import {PronunciationControls} from "./PronunciationControls";
import type {RussianWorkbookItem, RussianWorkbookLesson} from "@/lib/russian-workbook";

/*
 * The Russian workbook player.
 *
 * The Russian course is sentence-first, like a language workbook: a lesson is a run of
 * tiny cards. Each sentence is shown big with its sound guide, heard on demand, then
 * practised twice: build it from word tiles when it has two or more words, or pick the
 * right Russian word when it is a single word. Every second sentence also asks what it
 * means. No long paragraphs, no lecture: short steps, many sentences.
 */

export type WorkbookStep =
  | {kind: "learn"; item: RussianWorkbookItem}
  | {kind: "choose-en"; item: RussianWorkbookItem; options: string[]}
  | {kind: "choose-ru"; item: RussianWorkbookItem; options: string[]}
  | {kind: "build"; item: RussianWorkbookItem; tiles: string[]}
  | {kind: "note"; note: string}
  | {kind: "recap"; items: RussianWorkbookItem[]};

function hashSeed(text: string): number {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function rng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function shuffled<T>(list: T[], random: () => number): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function wordsOf(ru: string): string[] {
  return ru.trim().split(/\s+/).filter(Boolean);
}

/** Build the card sequence for one lesson. Deterministic, so server and browser agree. */
export function buildWorkbookSteps(topicId: string, lesson: RussianWorkbookLesson): WorkbookStep[] {
  const random = rng(hashSeed(`${topicId}|${lesson.note}`));
  const steps: WorkbookStep[] = [];
  const items = lesson.items;
  const singleWordPool = items.filter((item) => wordsOf(item.ru).length === 1).map((item) => item.ru);
  items.forEach((item, index) => {
    steps.push({kind: "learn", item});
    const tokens = wordsOf(item.ru);
    if (tokens.length >= 2) {
      const pool = [...new Set(items.filter((other) => other !== item).flatMap((other) => wordsOf(other.ru)))].filter(
        (word) => !tokens.includes(word),
      );
      const distractorWords = shuffled(pool, random).slice(0, tokens.length >= 4 ? 1 : 2);
      steps.push({kind: "build", item, tiles: shuffled([...tokens, ...distractorWords], random)});
      if (index % 2 === 1) {
        const enPool = items.filter((other) => other.en !== item.en).map((other) => other.en);
        const wrong = enPool[Math.floor(random() * enPool.length)];
        steps.push({kind: "choose-en", item, options: shuffled([item.en, wrong], random)});
      }
    } else {
      const ruPool = (singleWordPool.length > 1 ? singleWordPool : items.map((other) => other.ru)).filter(
        (ru) => ru !== item.ru,
      );
      const wrong = ruPool[Math.floor(random() * ruPool.length)] ?? "нет";
      steps.push({kind: "choose-ru", item, options: shuffled([item.ru, wrong], random)});
    }
  });
  steps.push({kind: "note", note: lesson.note});
  steps.push({kind: "recap", items});
  return steps;
}

function RussianLine({item}: {item: RussianWorkbookItem}) {
  return (
    <div className="rw-line">
      <p className="rw-ru" lang="ru">{item.ru}</p>
      <p className="rw-latin" lang="en">{item.latin}</p>
      <p className="rw-en">{item.en}</p>
      <PronunciationControls russian={item.ru} latin={item.latin} />
    </div>
  );
}

function LearnCard({item, onNext, isLast}: {item: RussianWorkbookItem; onNext: () => void; isLast: boolean}) {
  return (
    <div className="rw-card rw-learn">
      <p className="rw-eyebrow">Listen, say it, remember it</p>
      <RussianLine item={item} />
      <div className="rw-actions">
        <button type="button" className="primary-action rw-next" onClick={onNext}>{isLast ? "Finish" : "Next"}</button>
      </div>
    </div>
  );
}

function ChooseEnCard({step, onNext}: {step: Extract<WorkbookStep, {kind: "choose-en"}>; onNext: () => void}) {
  const [wrong, setWrong] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const choose = (option: string) => {
    if (done) return;
    if (option === step.item.en) setDone(true);
    else setWrong((current) => [...current, option]);
  };
  return (
    <div className="rw-card">
      <p className="rw-eyebrow">What does it mean?</p>
      <RussianLine item={step.item} />
      <div className="rw-options" role="group" aria-label="Choose the English meaning">
        {step.options.map((option) => (
          <button
            key={option}
            type="button"
            className={`rw-option ${done && option === step.item.en ? "rw-correct" : ""} ${wrong.includes(option) ? "rw-wrong" : ""}`}
            onClick={() => choose(option)}
            disabled={done || wrong.includes(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <div role="status" aria-live="polite" className="rw-feedback">
        {done ? <p className="rw-good">Yes. {step.item.en}.</p> : wrong.length ? <p className="rw-try">Not that one. Read the Russian again, listen if you like, then try once more.</p> : null}
      </div>
      {done && <div className="rw-actions"><button type="button" className="primary-action rw-next" onClick={onNext}>Next</button></div>}
    </div>
  );
}

function ChooseRuCard({step, onNext}: {step: Extract<WorkbookStep, {kind: "choose-ru"}>; onNext: () => void}) {
  const [wrong, setWrong] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const choose = (option: string) => {
    if (done) return;
    if (option === step.item.ru) setDone(true);
    else setWrong((current) => [...current, option]);
  };
  return (
    <div className="rw-card">
      <p className="rw-eyebrow">Which one says this in Russian?</p>
      <p className="rw-prompt">{step.item.en}</p>
      <div className="rw-options" role="group" aria-label="Choose the Russian word">
        {step.options.map((option) => (
          <button
            key={option}
            type="button"
            lang="ru"
            className={`rw-option rw-option-ru ${done && option === step.item.ru ? "rw-correct" : ""} ${wrong.includes(option) ? "rw-wrong" : ""}`}
            onClick={() => choose(option)}
            disabled={done || wrong.includes(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <div role="status" aria-live="polite" className="rw-feedback">
        {done ? <p className="rw-good">Yes. {step.item.ru} ({step.item.latin}).</p> : wrong.length ? <p className="rw-try">Not that one. Look for the shape of the word, then try again.</p> : null}
      </div>
      {done && <div className="rw-actions"><button type="button" className="primary-action rw-next" onClick={onNext}>Next</button></div>}
    </div>
  );
}

function BuildCard({step, onNext}: {step: Extract<WorkbookStep, {kind: "build"}>; onNext: () => void}) {
  const [picked, setPicked] = useState<number[]>([]);
  const [state, setState] = useState<"open" | "good" | "told">("open");
  const target = wordsOf(step.item.ru);
  const assembled = picked.map((index) => step.tiles[index]).join(" ");
  const pick = (index: number) => {
    if (state !== "open" || picked.includes(index)) return;
    setPicked((current) => [...current, index]);
  };
  const check = () => {
    if (assembled === target.join(" ")) setState("good");
    else setState("told");
  };
  return (
    <div className="rw-card">
      <p className="rw-eyebrow">Build the Russian sentence</p>
      <p className="rw-prompt">{step.item.en}</p>
      <p className="rw-build" aria-label="Your sentence">
        {picked.length ? picked.map((index) => step.tiles[index]).join(" ") : "Tap the words in order"}
      </p>
      <div className="rw-tiles" role="group" aria-label="Word tiles">
        {step.tiles.map((tile, index) => (
          <button
            key={`${tile}-${index}`}
            type="button"
            lang="ru"
            className="rw-tile"
            onClick={() => pick(index)}
            disabled={picked.includes(index) || state !== "open"}
          >
            {tile}
          </button>
        ))}
      </div>
      {state === "open" && (
        <div className="rw-actions">
          <button type="button" className="secondary-action" onClick={() => setPicked([])} disabled={!picked.length}>Clear</button>
          <button type="button" className="primary-action" onClick={check} disabled={picked.length !== target.length}>Check</button>
        </div>
      )}
      <div role="status" aria-live="polite" className="rw-feedback">
        {state === "good" && <p className="rw-good">Yes. {step.item.ru} ({step.item.latin}).</p>}
        {state === "told" && <p className="rw-try">Not yet. The sentence is below. Read it once, then say it out loud.</p>}
      </div>
      {state !== "open" && (
        <div className="rw-answer">
          <RussianLine item={step.item} />
          <div className="rw-actions"><button type="button" className="primary-action rw-next" onClick={onNext}>Next</button></div>
        </div>
      )}
    </div>
  );
}

function NoteCard({note, onNext}: {note: string; onNext: () => void}) {
  return (
    <div className="rw-card rw-note-card">
      <p className="rw-eyebrow">Remember this one thing</p>
      <p className="rw-note-text">{note}</p>
      <div className="rw-actions"><button type="button" className="primary-action rw-next" onClick={onNext}>Next</button></div>
    </div>
  );
}

function RecapCard({items}: {items: RussianWorkbookItem[]}) {
  return (
    <div className="rw-card rw-recap">
      <p className="rw-eyebrow">Lesson complete</p>
      <h2>You practised {items.length} sentences</h2>
      <ul className="rw-recap-list">
        {items.map((item) => (
          <li key={item.ru}><strong lang="ru">{item.ru}</strong> <span>{item.en}</span></li>
        ))}
      </ul>
      <p className="rw-recap-hint">Save this lesson below to keep your place, then start the next one.</p>
    </div>
  );
}

export function RussianWorkbook({topicId, lesson}: {topicId: string; lesson: RussianWorkbookLesson}) {
  const steps = useMemo(() => buildWorkbookSteps(topicId, lesson), [topicId, lesson]);
  const [index, setIndex] = useState(0);
  const step = steps[Math.min(index, steps.length - 1)];
  const advance = () => setIndex((current) => Math.min(current + 1, steps.length - 1));
  const percent = Math.round(((index + 1) / steps.length) * 100);
  return (
    <section className="rw" aria-label="Russian workbook lesson">
      <div className="rw-progress">
        <span>Card {index + 1} of {steps.length}</span>
        <div className="rw-bar" role="progressbar" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={index + 1} aria-label="Lesson progress"><i style={{width: `${percent}%`}} /></div>
      </div>
      <div key={index}>
        {step.kind === "learn" && <LearnCard item={step.item} onNext={advance} isLast={index === steps.length - 1} />}
        {step.kind === "choose-en" && <ChooseEnCard step={step} onNext={advance} />}
        {step.kind === "choose-ru" && <ChooseRuCard step={step} onNext={advance} />}
        {step.kind === "build" && <BuildCard step={step} onNext={advance} />}
        {step.kind === "note" && <NoteCard note={step.note} onNext={advance} />}
        {step.kind === "recap" && <RecapCard items={step.items} />}
      </div>
    </section>
  );
}
