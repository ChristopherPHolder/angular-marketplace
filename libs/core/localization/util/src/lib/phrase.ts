/**
 * Something to read that code made up, such as why a form can't be sent. It is
 * in English, with placeholders. A text in `values`, such as the name of a
 * field, can be translated as well.
 */
export interface Phrase {
  readonly text: string;
  readonly values?: Readonly<Record<string, string | number>>;
}
