/**
 * What counts as backing for a lesson, by subject.
 *
 * The owner's instruction was that content should be backed by research and cite the
 * studies. That is exactly right for the empirical courses and meaningless for the rest:
 * a calculus lesson rests on a theorem, a literature lesson on a text, and a cryptology
 * lesson on a specification and a proof. Pretending otherwise would mean citing a paper
 * next to an equation that does not need one, which teaches a reader that citations are
 * decoration.
 *
 * So the standard is per subject, and each basis names the kind of authority that can
 * actually settle a claim in that field:
 *
 *   peer-reviewed  an empirical course, where a claim about the world needs a study
 *   standards      a formal course, where a claim about a system needs a specification
 *   scholarly      a humanities course, where a claim about a text needs an edition
 *   institutional  a practical course, where a claim about a rule needs the body that made it
 *
 * The catalogue test enforces the basis that applies, and the numeric floors there are
 * raised as remediation lands rather than set to an aspiration that would fail the suite
 * for months.
 */
export type CitationBasis = 'peer-reviewed' | 'standards' | 'scholarly' | 'institutional';

export const citationBasis: Record<string, CitationBasis> = {
  neuroscience: 'peer-reviewed',
  psychiatry: 'peer-reviewed',
  skincare: 'peer-reviewed',
  'veterinary-science': 'peer-reviewed',
  cryptology: 'standards',
  calculus: 'standards',
  chemistry: 'peer-reviewed',
  statistics: 'peer-reviewed',
  'adhd-autism': 'peer-reviewed',
  literature: 'scholarly',
  theology: 'scholarly',
  philosophy: 'scholarly',
  russian: 'scholarly',
  finance: 'institutional',
  'business-funding': 'institutional',
  music: 'institutional',
  python: 'standards',
  cpp: 'standards',
  unix: 'standards',
  linux: 'standards',
  pharmacology: 'peer-reviewed',
  c: 'standards',
  java: 'standards',
  javascript: 'standards',
  sql: 'standards',
  rust: 'standards',
  go: 'standards',
};

/**
 * Hosts whose pages are peer-reviewed literature, systematic reviews, or official
 * clinical guidance. Deliberately narrow: a university press blog or a popular summary
 * is useful reading but is not the same claim of authority.
 */
const PEER_REVIEWED = [
  /(^|\.)pubmed\.ncbi\.nlm\.nih\.gov$/i,
  /(^|\.)pmc\.ncbi\.nlm\.nih\.gov$/i,
  /(^|\.)ncbi\.nlm\.nih\.gov$/i,
  /(^|\.)nih\.gov$/i,
  /(^|\.)who\.int$/i,
  /(^|\.)cochrane\.org$/i,
  /(^|\.)nice\.org\.uk$/i,
  /(^|\.)aafp\.org$/i,
  /(^|\.)doi\.org$/i,
  /(^|\.)nejm\.org$/i,
  /(^|\.)bmj\.com$/i,
  /(^|\.)nature\.com$/i,
  /(^|\.)sciencedirect\.com$/i,
  /(^|\.)springer\.com$/i,
  /(^|\.)wiley\.com$/i,
  /(^|\.)jamanetwork\.com$/i,
  /(^|\.)journals\.plos\.org$/i,
  /(^|\.)frontiersin\.org$/i,
];

/** Standards bodies and specification archives: what settles a claim about a system. */
const STANDARDS = [
  /(^|\.)nist\.gov$/i,
  /(^|\.)csrc\.nist\.gov$/i,
  /(^|\.)nvlpubs\.nist\.gov$/i,
  /(^|\.)rfc-editor\.org$/i,
  /(^|\.)iacr\.org$/i,
  /(^|\.)eprint\.iacr\.org$/i,
  /* Canonical language, operating system and build documentation: the reference
     that settles a claim in the Python, C++, Unix and Linux courses. */
  /(^|\.)python\.org$/i,
  /(^|\.)pytest\.org$/i,
  /(^|\.)cppreference\.com$/i,
  /(^|\.)cmake\.org$/i,
  /(^|\.)isocpp\.github\.io$/i,
  /(^|\.)opengroup\.org$/i,
  /(^|\.)man7\.org$/i,
  /(^|\.)kernel\.org$/i,
  /(^|\.)freedesktop\.org$/i,
  /(^|\.)systemd\.io$/i,
  /(^|\.)debian\.org$/i,
  /(^|\.)linuxfoundation\.org$/i,
  /(^|\.)archlinux\.org$/i,
  /(^|\.)nftables\.org$/i,
  /* The canonical documentation for the programming-language departments: the JDK
     and the Java tutorials, MDN and Node for JavaScript, PostgreSQL and SQLite for
     SQL, the Rust book, Cargo and Tokio for Rust, go.dev and pkg.go.dev for Go. */
  /(^|\.)oracle\.com$/i,
  /(^|\.)openjdk\.org$/i,
  /(^|\.)dev\.java$/i,
  /(^|\.)developer\.mozilla\.org$/i,
  /(^|\.)nodejs\.org$/i,
  /(^|\.)postgresql\.org$/i,
  /(^|\.)sqlite\.org$/i,
  /(^|\.)rust-lang\.org$/i,
  /(^|\.)tokio\.rs$/i,
  /(^|\.)go\.dev$/i,
  /(^|\.)gradle\.org$/i,
  /(^|\.)apache\.org$/i,
];

const hostOf = (url: string): string => {
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
};

export const isPeerReviewed = (url: string): boolean => PEER_REVIEWED.some((pattern) => pattern.test(hostOf(url)));
export const isStandard = (url: string): boolean => STANDARDS.some((pattern) => pattern.test(hostOf(url)));

/**
 * A floor per subject, measured rather than assumed. Raise these as lessons gain
 * peer-reviewed or standards-backed readings; never lower them.
 */
export const citationFloors: Record<string, {lessonsWithBasis: number}> = {
  neuroscience: {lessonsWithBasis: 81},
  psychiatry: {lessonsWithBasis: 87},
  skincare: {lessonsWithBasis: 64},
  'veterinary-science': {lessonsWithBasis: 39},
  cryptology: {lessonsWithBasis: 10},
  python: {lessonsWithBasis: 20},
  cpp: {lessonsWithBasis: 20},
  unix: {lessonsWithBasis: 20},
  linux: {lessonsWithBasis: 20},
  pharmacology: {lessonsWithBasis: 20},
  c: {lessonsWithBasis: 20},
  java: {lessonsWithBasis: 20},
  javascript: {lessonsWithBasis: 20},
  sql: {lessonsWithBasis: 20},
  rust: {lessonsWithBasis: 20},
  go: {lessonsWithBasis: 20},
};
