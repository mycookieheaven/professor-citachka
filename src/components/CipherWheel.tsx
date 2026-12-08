"use client";
import {useId, useState} from 'react';

/**
 * A working Caesar cipher, on the Cryptology department page.
 *
 * Lesson one of the course argues that a shift cipher is a fixed substitution and that
 * its weakness is the pattern it preserves. Handing the reader a wheel they can turn
 * proves both claims in about four seconds: the letters move, and the shape of the
 * words never does.
 *
 * It is a real cipher over A to Z with the case and spacing preserved, not a mock. The
 * shift is 0 to 25 because 26 is the identity, and the readout is a live region so a
 * screen reader hears the result change without hunting for it.
 */
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function shiftText(text: string, shift: number): string {
  const offset = ((shift % 26) + 26) % 26;
  return Array.from(text)
    .map((character) => {
      const upper = character.toUpperCase();
      const index = ALPHABET.indexOf(upper);
      if (index === -1) return character;
      const moved = ALPHABET[(index + offset) % 26];
      return character === upper ? moved : moved.toLowerCase();
    })
    .join('');
}

export function CipherWheel() {
  const [shift, setShift] = useState(3);
  const [text, setText] = useState('ATTACK AT DAWN');
  const [touched, setTouched] = useState(false);
  const shiftId = useId();
  const textId = useId();
  const ciphertext = shiftText(text, shift);

  return (
    <section
      className="cipher-wheel"
      aria-labelledby={`${shiftId}-title`}
      data-shift-changed={touched ? 'true' : 'false'}
      data-testid="cipher-wheel"
    >
      <h2 id={`${shiftId}-title`} className="cipher-ring">Turn the wheel yourself</h2>
      <p>
        A Caesar cipher moves every letter along the alphabet by a fixed number and nothing else.
        Type something, then turn the wheel and watch the words scramble while their shape stays
        exactly the same.
      </p>
      <div className="cipher-row">
        <label htmlFor={textId}>
          Your message
          <input
            id={textId}
            type="text"
            value={text}
            maxLength={60}
            onChange={(event) => setText(event.target.value)}
            spellCheck={false}
            autoComplete="off"
          />
        </label>
        <label htmlFor={shiftId}>
          Shift: {shift}
          <input
            id={shiftId}
            type="range"
            min={0}
            max={25}
            value={shift}
            onChange={(event) => {
              setShift(Number(event.target.value));
              setTouched(true);
            }}
          />
        </label>
      </div>
      <div className="cipher-readout" role="status" aria-live="polite">
        <span>Plaintext</span>
        <span className="cipher-text">{text || ' '}</span>
        <span>Ciphertext at shift {shift}</span>
        <span className="cipher-text" data-testid="cipher-output">{ciphertext || ' '}</span>
      </div>
      <p>
        Set the shift to 0 and nothing changes, which is the whole reason a shift cipher is easy to
        break: with only 25 useful settings you can simply try them all.
      </p>
    </section>
  );
}
