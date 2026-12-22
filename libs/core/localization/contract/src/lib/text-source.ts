export interface TranslationRequest {
  readonly market: string;
  /** Such as `de` or `pt-BR`. */
  readonly language: string;
}

/** A market's texts in one language, its own words included. */
export interface Translation {
  /** What was found: `de` can answer a request for `de-AT`. */
  readonly language: string;
  /** By the English text in the code. */
  readonly texts: Readonly<Record<string, string>>;
}

/** Whatever holds the texts: our own backend, or a content system behind it. */
export interface TextSource {
  /** Rejects when the market doesn't speak anything close to the language. */
  translation(request: TranslationRequest): Promise<Translation>;
}
