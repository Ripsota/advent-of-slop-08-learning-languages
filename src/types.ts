export type UserGender = 'female' | 'male' | 'nonbinary';

export type DatePreference = 'female' | 'male' | 'nonbinary' | 'any';

export type CharacterGender = 'female' | 'male' | 'nonbinary';

export type CharacterId = 'doctor' | 'it-nerd' | 'sport-freak' | 'travel' | 'teacher';

export type DateStage = 'intro' | 'cards' | 'quiz' | 'result';

export type Screen = 'setup' | 'lounge' | 'date';

export interface VocabWord {
  /** Exact target word as it appears in the introduction */
  word: string;
  /** Optional Italian article or grammar tag, e.g. "m. noun", "verb (io)" */
  grammar: string;
  /** Phonetic pronunciation guide for English speakers */
  pronunciation: string;
  /** English meaning */
  english: string;
  /** A1 example sentence in Italian */
  exampleIt: string;
  /** English translation of the example sentence */
  exampleEn: string;
}

export interface QuizQuestion {
  /** Text before the blank */
  before: string;
  /** Text after the blank */
  after: string;
  /** The exact target word that fills the blank */
  answer: string;
  /** 3 distractor words from the same character's 10-word deck */
  distractors: [string, string, string];
  /** English translation of the complete sentence */
  englishHint: string;
}

export interface GenderPersona {
  name: string;
  roleLabel: string;
  tagline: string;
  /** Italian intro with {userGreeting} placeholder adjusted for the user's gender */
  introIt: string;
  introEn: string;
}

export interface CharacterDefinition {
  id: CharacterId;
  tableNumber: number;
  archetypeEn: string;
  archetypeIt: string;
  accentColor: string;
  emoji: string;
  personas: Record<CharacterGender, GenderPersona>;
  words: VocabWord[];
  quiz: QuizQuestion[];
}

export interface DateProgress {
  cardsKnown: string[];
  cardsReview: string[];
  bestScore: number | null;
  lastScore: number | null;
  completed: boolean;
}
