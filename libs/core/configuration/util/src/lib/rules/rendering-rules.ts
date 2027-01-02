/**
 * How the pages of a market get to the browser. `docs/rendering.md` says what
 * each of them gains and costs, with numbers.
 */
export interface RenderingRules {
  /**
   * The server draws a page before it sends it. `false` leaves that to the
   * browser, which gets an empty page: nothing for a search engine to read,
   * and nothing to see until the scripts ran.
   */
  readonly server?: boolean;
  /**
   * With `true` a page is sent in parts: what stands around its widgets at
   * once, and each widget when its data is there. The first part is there
   * sooner, the last one later, and no proxy keeps such a page.
   */
  readonly streaming?: boolean;
  /**
   * With `true` the server keeps the parts that look the same for everybody
   * and writes them into the next page as they are. Only where pages are sent
   * in parts.
   */
  readonly cache?: boolean;
  /**
   * What the browser loads for the pages behind the links somebody can see:
   * their code and what they show first, only their code, or nothing before
   * somebody points at one. Never more than nothing for people who save data.
   */
  readonly ahead?: 'data' | 'code' | 'nothing';
  /**
   * How many minutes old a page may be, and what it loads, for somebody who
   * isn't signed in. On Cloudflare it then comes from what was kept, without
   * waiting for the server, and a new one is made for the next visitor. Not for
   * a market where minutes count, such as one with auctions, nor for one that
   * tries out variants.
   */
  readonly mayBeOld?: number;
}

/** One of the things a server can do with a page. */
export type RenderingStep = 'server' | 'streaming' | 'cache';

/** In the order they build on each other. */
export const RENDERING_STEPS = [
  'server',
  'streaming',
  'cache',
] as const satisfies readonly RenderingStep[];

/** What happens to a page, without gaps. */
export type Rendering = Readonly<Record<RenderingStep, boolean>>;

const EVERY_STEP: Rendering = { server: true, streaming: true, cache: true };

/** What sending in parts costs is for a market or a deployment to want. */
export const WHOLE_PAGES: Rendering = {
  server: true,
  streaming: false,
  cache: false,
};

/**
 * What happens to the pages of a market. Its own rules count first, then what
 * the server was told, and without either a page is drawn and sent whole. Each
 * step needs the one before.
 *
 * @param told what the server was told to do. No market gets more than that.
 */
export function renderingOf(
  rules: RenderingRules | undefined,
  told?: Rendering,
): Rendering {
  const most = told ?? EVERY_STEP;
  const usual = told ?? WHOLE_PAGES;
  const does = (step: RenderingStep) =>
    most[step] && (rules?.[step] ?? usual[step]);
  const server = does('server');
  const streaming = server && does('streaming');
  return { server, streaming, cache: streaming && does('cache') };
}
