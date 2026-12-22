/** Translations, by the English text in the code. */
export type Words = Readonly<Record<string, string>>;

/** Of one language, by area. */
export type WordsByArea = Readonly<Record<string, Words>>;

export const allWords = (areas: WordsByArea): Words =>
  Object.assign({}, ...Object.values(areas));
