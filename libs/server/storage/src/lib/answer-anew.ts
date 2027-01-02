import type { RecordsDatabase, Wanted } from './records-database';
import { Attempt, Snapshot } from './snapshot';

export interface AnswerAnew {
  readonly database: RecordsDatabase;
  /**
   * What a request is about, such as its market. Requests about the same
   * thing mostly ask for the same records.
   */
  readonly about: (request: Request) => string;
  /** What a request about this will ask for, as far as anybody knows before. */
  readonly wanted: (about: string) => Wanted;
  /** What only this one request needs, such as a file. The next ones don't read it. */
  readonly isOnlyForNow?: (name: string) => boolean;
  /**
   * Answers from what was read so far, with a server that is built for this
   * and gone afterwards. Called again when something was missing.
   */
  readonly answer: (request: Request, storage: Attempt) => Promise<Response>;
}

/** After so many there is something that reading doesn't bring. */
const MOST_ATTEMPTS = 8;
/** What is remembered about what requests ask for. A hint, never the truth. */
const MOST_HINTS = 400;
const WITHOUT_BODY = [101, 204, 205, 304];

/** The same answer with all of its body there, so nothing is still at work on it. */
export const completed = async (response: Response): Promise<Response> =>
  WITHOUT_BODY.includes(response.status)
    ? response
    : new Response(await response.arrayBuffer(), response);

/**
 * Answers every request with a server of its own, which reads what it needs
 * from the database and remembers nothing afterwards. So any number of them
 * can run next to each other, and none has to be there between two requests.
 *
 * What a request writes reaches the database after the answer is complete, and
 * before it goes out. Two requests that write the same key at the same time
 * don't know of each other: the later one wins.
 */
export function answerAnew({
  database,
  about,
  wanted,
  isOnlyForNow = () => false,
  answer,
}: AnswerAnew) {
  const hints = new Map<string, Set<string>>();
  const learn = (subject: string, names: readonly string[]) => {
    let known = hints.get(subject);
    if (!known) hints.set(subject, (known = new Set()));
    if (known.size < MOST_HINTS) for (const name of names) known.add(name);
  };

  return async (request: Request): Promise<Response> => {
    const subject = about(request);
    // A body can be read once, and every attempt needs it.
    const body = ['GET', 'HEAD'].includes(request.method)
      ? undefined
      : await request.arrayBuffer();
    const snapshot = new Snapshot();
    const { names = [], startingWith } = wanted(subject);
    let next: Wanted = {
      names: [...names, ...(hints.get(subject) ?? [])],
      startingWith,
    };
    for (let attempts = 1; ; attempts++) {
      snapshot.take(next, await database.read(next));
      const attempt = snapshot.attempt();
      const response = await answer(new Request(request, { body }), attempt);
      // Whoever writes the body may still read and write records.
      const complete = await completed(response);
      if (!attempt.missed.length) {
        if (attempt.changes.length) await database.write(attempt.changes);
        return complete;
      }
      if (attempts === MOST_ATTEMPTS) {
        throw new Error(`Still not read: ${attempt.missed.join(', ')}`);
      }
      learn(
        subject,
        attempt.missed.filter((name) => !isOnlyForNow(name)),
      );
      next = { names: attempt.missed };
    }
  };
}
