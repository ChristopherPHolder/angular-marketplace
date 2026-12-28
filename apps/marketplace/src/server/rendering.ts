import { RenderMode } from '@angular/ssr';
import { withStreaming } from '@push-based/ngstream-angular-cli';
import {
  type Rendering,
  renderingOf,
} from '@marketplace/core/configuration/util';
import { withFirstPictures } from '../app/first-pictures';
import type { PageContext } from './own-address';

/** What `withStreaming()` takes: the engine of `@angular/ssr`, for Node or not. */
interface Engine {
  handle(request: never, context?: unknown): Promise<Response | null>;
}

/** The route `@angular/ssr` matched a request to. */
interface MatchedRoute {
  readonly renderMode: RenderMode;
}

type Render = (
  request: Request,
  route: MatchedRoute,
  context?: unknown,
) => Promise<Response | null>;

/**
 * The parts of `@angular/ssr` that are used here, none of them public.
 * `withStreaming()` goes by the same ones, so both break together.
 */
interface ServerApp {
  handleRendering: Render;
}
interface AppEngine {
  getAngularServerAppForRequest(url: URL): Promise<ServerApp | null>;
}

/** Engines that ask already: one is set up for the port and for Vite alike. */
const asking = new WeakSet<Engine>();

/** On `<html>`, where `provideChosenMarket()` looks for it. */
const MARKET = 'data-market';

/**
 * Lets every page say how it gets to the browser, with the `rendering` of its
 * `PageContext`: in parts, whole, or not drawn at all. Angular's engine knows
 * one way for a route, and all our pages are one route.
 *
 * @param told what this server was told to do. Where no page may be sent in
 * parts, nothing of that is set up.
 * @returns the engine it was given
 */
export function renderingAsAsked<E extends Engine>(
  engine: E,
  told: Rendering | undefined,
): E {
  if (asking.has(engine)) return engine;
  asking.add(engine);
  if (told?.streaming !== false) withStreaming(engine);
  // The engine for Node has the other one inside.
  const inner = ((engine as { angularAppEngine?: unknown }).angularAppEngine ??
    engine) as AppEngine;
  const find = inner.getAngularServerAppForRequest.bind(inner);
  const prepared = new WeakSet<ServerApp>();

  inner.getAngularServerAppForRequest = async (url) => {
    const app = await find(url);
    if (app && !prepared.has(app)) {
      prepared.add(app);
      // `withStreaming()` put its own in front of the one the class has.
      const inParts = app.handleRendering.bind(app);
      const whole = (
        Object.getPrototypeOf(app) as ServerApp
      ).handleRendering.bind(app);
      app.handleRendering = (request, route, context) => {
        const page = context as PageContext | undefined;
        // Whoever asks without saying how gets a page as it always was.
        const { server, streaming } =
          page?.rendering ?? renderingOf(undefined, told);
        if (!server) return undrawn(whole, request, route, page);
        if (!streaming) return whole(request, route, context);
        return inParts(request, route, context).then(firstPartMarked);
      };
    }
    return app;
  };
  return engine;
}

/**
 * A page in parts with its first pictures marked: they are in the first part,
 * which is all a browser has when it decides what to fetch.
 */
function firstPartMarked(answer: Response | null): Response | null {
  if (!answer?.body) return answer;
  const text = new TextDecoder();
  const bytes = new TextEncoder();
  let isFirst = true;
  const marked = answer.body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(part, controller) {
        controller.enqueue(
          isFirst ? bytes.encode(withFirstPictures(text.decode(part))) : part,
        );
        isFirst = false;
      },
    }),
  );
  return new Response(marked, answer);
}

/**
 * The page as the build left it, for the browser to draw. Angular has that
 * for routes it never draws on the server.
 */
async function undrawn(
  render: Render,
  request: Request,
  route: MatchedRoute,
  page: PageContext | undefined,
): Promise<Response | null> {
  const answer = await render(
    request,
    { ...route, renderMode: RenderMode.Client },
    page,
  );
  if (!answer || !page?.market) return answer;
  // What the app writes down for the browser when it is drawn here.
  const html = (await answer.text()).replace(
    /<html\b/i,
    `$& ${MARKET}="${page.market}"`,
  );
  return new Response(html, answer);
}
