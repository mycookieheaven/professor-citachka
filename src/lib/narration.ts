import type {Topic} from './programs';

/**
 * The narration script Professor Citachka reads for a lesson.
 *
 * The newest courses carry an authored `narration`: a spoken welcome in the
 * Professor's own teaching voice. Every other lesson still gets a narration track
 * composed from its own title, opening sentences, summary and application task, so
 * the Listen control is never dead on any lesson in the catalogue.
 */
export type NarrationPart = {heading: string; text: string};

const cleanSpeech = (text: string) =>
  String(text ?? '')
    .replace(/->/g, ' to ')
    .replace(/::/g, ' ')
    .replace(/`/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const firstSentences = (text: string, count: number) => {
  const sentences = String(text ?? '').match(/[^.!?]+[.!?]+/g) ?? [];
  const picked = sentences.slice(0, count).join(' ').trim();
  return picked || String(text ?? '').trim();
};

export function lessonNarration(topic: Topic, programTitle: string): NarrationPart[] {
  const parts: NarrationPart[] = [];
  const authored = topic.narration?.trim();
  const welcome = authored
    ? authored
    : `Welcome to ${topic.title}, a lesson in the ${programTitle} department. ${firstSentences(topic.explanation, 2)}`;
  if (welcome) parts.push({heading: 'Welcome from Professor Citachka', text: cleanSpeech(welcome)});
  const summary = topic.depth?.summary?.trim();
  if (summary) parts.push({heading: 'What to retain', text: cleanSpeech(summary)});
  const application = (topic.depth?.application ?? topic.practice ?? '').trim();
  if (application) parts.push({heading: 'How to apply it', text: cleanSpeech(application)});
  return parts.filter((part) => part.text.length > 0);
}
