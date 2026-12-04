// Shapes for terms.json, consumed by the clipslesson section. See AGENTS.md section 5.

export interface Sequence {
  readonly id: string;
  readonly start: string;
  readonly end: string;
}

export interface Term {
  readonly sequenceId: string;
  readonly term: string;
  readonly stillframe: string;
  readonly framingXOffset: number;
  readonly definition: string;
  readonly image?: string;
}

export interface TermsData {
  readonly sequences: readonly Sequence[];
  readonly terms: readonly Term[];
  // Optional HTML labels for the clipslesson start/end screens.
  // When omitted, the player falls back to its built-in default texts.
  readonly beginTitle?: string;
  readonly endTitle?: string;
}

// Vanilla player API commands invoked by the React layer (headless mode).
// See AGENTS.md section 4, "Division of Responsibility in clipslesson".
export type ShowStillframe = (stillframe: string, framingXOffset: number) => void;
// `stopAt` is an opaque timecode boundary (React passes `sequence.end`); the player
// watches for it and emits `sequenceOver` without knowing what a "sequence" is.
export type Play = (time: string, stopAt?: string) => void;
