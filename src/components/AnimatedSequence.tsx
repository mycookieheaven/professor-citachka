"use client";
import {useEffect, useState} from 'react';
import styles from './AnimatedSequence.module.css';

export type StudySequence = {title: string; description: string; steps: string[]};

/**
 * The animated study sequence every lesson can play.
 *
 * The authored `visual` on a lesson is a labelled processing trace. Here it becomes a
 * stage that animates from step to step: a filled progress rail, a popping marker, a
 * card that slides in on each change, and a list of every step that can be clicked to
 * jump. It never starts on its own, the Play button drives it, and under reduced
 * motion the stage stays still while the step buttons and the full list keep working.
 */
export function AnimatedSequence({visual}: {visual: StudySequence}) {
  const steps = visual.steps;
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!media) return;
    const update = () => { setReduced(media.matches); if (media.matches) setPlaying(false); };
    update();
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    if (!playing || reduced) return;
    const timer = setTimeout(() => {
      if (step >= steps.length - 1) setPlaying(false);
      else setStep((current) => Math.min(current + 1, steps.length - 1));
    }, 5200);
    return () => clearTimeout(timer);
  }, [playing, reduced, step, steps.length]);

  const go = (next: number) => { setPlaying(false); setStep(Math.max(0, Math.min(steps.length - 1, next))); };
  const progress = steps.length > 1 ? (step / (steps.length - 1)) * 100 : 100;

  return <figure className={`learning-panel animated-sequence ${styles.sequence}`} aria-label={visual.title}>
    <h2>{visual.title}</h2>
    <p className={styles.description}>{visual.description}</p>
    <div className={styles.rail} aria-hidden="true">
      <span className={styles.railTrack}><span className={styles.railFill} style={{width: `${progress}%`}} /></span>
      {steps.map((_, index) => <span key={index} className={`${styles.dot} ${index === step ? styles.dotActive : ''} ${index < step ? styles.dotDone : ''}`} />)}
    </div>
    <div key={step} className={styles.stage}>
      <span className={styles.stageNumber}>Step {step + 1} of {steps.length}</span>
      <p className={styles.stageText} aria-live="polite">{steps[step]}</p>
    </div>
    <div className={styles.controls}>
      <button type="button" onClick={() => go(step - 1)} disabled={step === 0}>Previous step</button>
      <button type="button" className={styles.play} onClick={() => { if (step >= steps.length - 1) setStep(0); setPlaying((value) => !value); }} disabled={reduced}>
        {playing ? 'Pause animation' : 'Play animation'}
      </button>
      <button type="button" onClick={() => go(step + 1)} disabled={step === steps.length - 1}>Next step</button>
      <button type="button" onClick={() => { setPlaying(false); setStep(0); }} disabled={step === 0 && !playing}>Restart</button>
    </div>
    {reduced && <p className={styles.note}>Reduced motion is on, so the sequence stays still. Use the step buttons or the full list below.</p>}
    <ol className={styles.steps}>
      {steps.map((text, index) => <li key={index}>
        <button type="button" className={index === step ? styles.stepActive : ''} aria-current={index === step ? 'step' : undefined} onClick={() => go(index)}>
          <span>Step {index + 1}.</span> {text}
        </button>
      </li>)}
    </ol>
    <figcaption className="small-note">Animated study sequence: labeled text steps that play in order. Not a video, and nothing plays until you press Play.</figcaption>
  </figure>;
}
