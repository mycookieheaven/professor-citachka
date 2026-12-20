"use client";
import {useMemo, useRef, useState} from 'react';
import {lessonNarration} from '@/lib/narration';
import type {Topic} from '@/lib/programs';

const RATES = [0.8, 0.9, 1, 1.1, 1.25];
const FEMININE = /female|samantha|aria|jenny|zira|serena|karen|moira|tessa|victoria|allison/i;

/**
 * Professor Citachka narrates the lesson.
 *
 * The narration is a short chaptered track: her spoken welcome (authored for every
 * new lesson, composed from the lesson itself elsewhere), the one thing to retain,
 * and how to apply it. Playback uses the browser's speech synthesiser, so nothing
 * is downloaded and the voice works offline. Every chapter can be replayed on its
 * own, and the full script is printed below for readers who prefer text or whose
 * browser has no voice installed.
 */
export function ProfessorNarration({topic, programTitle}: {topic: Topic; programTitle: string}) {
  const parts = useMemo(() => lessonNarration(topic, programTitle), [topic, programTitle]);
  const [state, setState] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [index, setIndex] = useState(0);
  const [notice, setNotice] = useState('');
  const [rate, setRate] = useState(1);
  const active = useRef(false);

  function stopSpeech() {
    active.current = false;
    if (typeof window !== 'undefined') window.speechSynthesis?.cancel();
  }

  function playFrom(start: number) {
    if (!parts.length) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      setNotice('This browser has no speech synthesis, so narration cannot play here. The full script is printed under Read the narration script.');
      return;
    }
    const speech = window.speechSynthesis;
    stopSpeech();
    active.current = true;
    setNotice('');
    setIndex(start);
    setState('playing');
    const voices = speech.getVoices?.() ?? [];
    const voice = voices.find((v) => /^en(-|_)/i.test(v.lang) && FEMININE.test(v.name)) ?? voices.find((v) => /^en(-|_)/i.test(v.lang));
    parts.slice(start).forEach((part, offset) => {
      const at = start + offset;
      const utterance = new SpeechSynthesisUtterance(`${part.heading}. ${part.text}`);
      utterance.lang = 'en-US';
      utterance.rate = rate;
      if (voice) utterance.voice = voice;
      utterance.onstart = () => { if (active.current) setIndex(at); };
      utterance.onend = () => {
        if (!active.current) return;
        if (at >= parts.length - 1) { active.current = false; setState('idle'); }
      };
      utterance.onerror = () => {
        if (!active.current) return;
        active.current = false;
        setState('idle');
        setNotice('The narration could not be played. Check that an English device voice is installed, then try again.');
      };
      speech.speak(utterance);
    });
  }

  const current = Math.min(index, parts.length - 1);

  return <section className="learning-panel professor-narration" aria-label="Professor Citachka narration">
    <h2>Professor Citachka narrates this lesson</h2>
    <p>Let her walk you through it in her own voice: a spoken welcome, the one thing to retain, and how to apply it. Listen while you read, or listen first and read second.</p>
    <div className="narration-controls">
      {state === 'idle' && <button type="button" className="primary-narration" onClick={() => playFrom(0)}><span aria-hidden="true">▶</span> Play narration</button>}
      {state === 'playing' && <button type="button" className="primary-narration" onClick={() => { window.speechSynthesis.pause(); setState('paused'); }}>Pause narration</button>}
      {state === 'paused' && <button type="button" className="primary-narration" onClick={() => { window.speechSynthesis.resume(); setState('playing'); }}>Resume narration</button>}
      {state !== 'idle' && <button type="button" onClick={() => { stopSpeech(); setState('idle'); }}>Stop narration</button>}
      <label>Speed <select aria-label="Narration speed" value={rate} disabled={state !== 'idle'} onChange={(event) => setRate(Number(event.target.value))}>
        {RATES.map((value) => <option key={value} value={value}>{value}x</option>)}
      </select></label>
    </div>
    {state !== 'idle' && <p role="status" aria-live="polite">Part {current + 1} of {parts.length}: {parts[current].heading}</p>}
    {notice && <p role="status">{notice}</p>}
    <ol className="narration-parts">
      {parts.map((part, i) => <li key={part.heading}>
        <button type="button" aria-current={state !== 'idle' && i === index ? 'true' : undefined} onClick={() => playFrom(i)}>
          <strong>{part.heading}</strong> <span>{state !== 'idle' && i === index ? 'now playing' : 'play from here'}</span>
        </button>
      </li>)}
    </ol>
    <details className="narration-script"><summary>Read the narration script</summary>
      {parts.map((part) => <div key={part.heading}><h3>{part.heading}</h3><p>{part.text}</p></div>)}
    </details>
  </section>;
}
