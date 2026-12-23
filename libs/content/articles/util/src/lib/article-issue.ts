/** Something in a text that could be better, or that has to be. */
export interface ArticleIssue {
  /** Different from the others of one article. */
  readonly id: string;
  /** `must` has to be done before anybody reads it. */
  readonly weight: 'must' | 'should';
  readonly about: 'words' | 'pictures' | 'links' | 'search';
  /** In English, for the `text` pipe. */
  readonly message: string;
  readonly values?: Readonly<Record<string, string | number>>;
  /** The block it is about, to go there. */
  readonly block?: string;
}
