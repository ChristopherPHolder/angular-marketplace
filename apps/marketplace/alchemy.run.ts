import * as Cloudflare from '@alchemy.run/cloudflare';
import * as Alchemy from 'alchemy';
import * as RemovalPolicy from 'alchemy/RemovalPolicy';
import { Effect } from 'effect';
import config from './cloudflare.config.ts';

/** The stage that `main` deploys. Every other one is a branch, or somebody trying. */
const LIVE = 'main';
const { worker } = config;
/** Where `nx build-cloudflare marketplace` puts the Worker. */
const built = `${import.meta.dirname}/.cloudflare/output/v1/workers/default`;

const settings = Object.fromEntries(
  Object.entries(worker.env).flatMap(([name, binding]) =>
    binding.type === 'text' ? [[name, binding.value]] : [],
  ),
);

/**
 * Everything the marketplace has at Cloudflare. A stage has a Worker, an
 * address and a database of its own, so a branch can't touch what is live.
 * What the Worker is made of comes from `cloudflare.config.ts`, as in the dev
 * server. See `docs/cloudflare.md`.
 */
export default Alchemy.Stack(
  'marketplace',
  {
    providers: Cloudflare.providers(),
    state: Cloudflare.state({ workerName: 'marketplace-state' }),
  },
  Effect.gen(function* () {
    const stage = yield* Alchemy.Stage;
    const isLive = stage === LIVE;
    const name = isLive ? worker.name : `${worker.name}-${stage}`;

    // Only the live ones can't be taken away, whoever asks for it.
    const database = yield* Cloudflare.D1.Database('Data', { name }).pipe(
      RemovalPolicy.protect(isLive),
    );
    const marketplace = yield* Cloudflare.Worker('Marketplace', {
      name,
      main: `${built}/bundle/index.js`,
      // Vite has done that, and `ngp` with it.
      bundle: false,
      compatibility: {
        date: worker.compatibilityDate,
        flags: [...worker.compatibilityFlags],
      },
      assets: { directory: `${built}/assets`, ...worker.assets },
      // Cloudflare keeps what `Kept` answers, and asks it only for the rest. What
      // stands in front of it looks at every request. See `src/worker.ts`.
      cache: { enabled: true },
      entrypoints: {
        default: { cache: { enabled: false } },
        Kept: { cache: { enabled: true } },
      },
      env: { ...settings, DATA: database },
      observability: worker.observability,
      // A page takes up to 2.5 seconds. Cloudflare would let it run for 30, and bill it.
      limits: { cpuMs: 5000 },
      workersDev: { enabled: true, previewsEnabled: false },
    }).pipe(RemovalPolicy.protect(isLive));

    return { url: marketplace.url };
  }),
);
