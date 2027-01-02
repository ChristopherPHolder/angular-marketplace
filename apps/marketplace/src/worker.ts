import { WorkerEntrypoint } from 'cloudflare:workers';
import { fromAnybody, keptFor, marketOfShared } from './worker/kept-answers';

/**
 * Everything else is read with the first answer that has to be made. Cloudflare
 * refuses a Worker that takes long to start, and what it has kept needs none of it.
 */
const open = async () => (await import('./worker/marketplace')).marketplace();

/** Only asked for what Cloudflare hasn't kept: see `alchemy.run.ts`. */
export class Kept extends WorkerEntrypoint {
  async fetch(request: Request): Promise<Response> {
    const { answer, mayBeOld } = await open();
    const minutes = mayBeOld.get(marketOfShared(request) ?? '') ?? 0;
    return keptFor(minutes, await answer(request));
  }
}

/**
 * In front of everything, and never kept itself. It is there to tell apart what
 * is the same for everybody, which Cloudflare can't see from a cookie.
 */
export default {
  fetch: async (request: Request, _env: unknown, { exports }: Surroundings) =>
    marketOfShared(request)
      ? exports.Kept.fetch(fromAnybody(request))
      : (await open()).answer(request),
};

interface Surroundings {
  /** The other ways into this Worker. */
  readonly exports: {
    readonly Kept: { fetch(request: Request): Promise<Response> };
  };
}
