import fastifyStatic from '@fastify/static';
import { FastifyPluginAsync } from 'fastify';
import { IncomingMessage } from 'node:http';
import { Readable } from 'node:stream';
import { ReadableStream } from 'node:stream/web';
import { SESSION_COOKIE } from '@marketplace/server/session';

export interface PagesOptions {
  /** The folder with everything the browser downloads. */
  readonly files: string;
  /** Draws a page. Nothing when there is none at this address. */
  readonly draw: (request: IncomingMessage) => Promise<Response | null>;
}

/**
 * With a part of their content in their name, so they never change. Vite's have
 * small letters too, but a folder of their own.
 */
const HASHED = /[\\/]assets[\\/].+-[\w-]{8}\.\w+$|-[A-Z0-9]{8}\.\w+$/;

/** The files of the app, and a page for every other address. */
export const pages: FastifyPluginAsync<PagesOptions> = async (
  app,
  { files, draw },
) => {
  // A route for each file. One for all of them compares every request with the
  // whole folder, which is slow with thousands of chunks, and it would take
  // the addresses of pages.
  app.register(fastifyStatic, {
    root: files,
    wildcard: false,
    index: false,
    cacheControl: false,
    setHeaders: (reply, path) => {
      reply.header(
        'Cache-Control',
        HASHED.test(path)
          ? 'public, max-age=31536000, immutable'
          : 'public, max-age=3600',
      );
    },
  });

  app.get('/*', async (request, reply) => {
    try {
      const page = await draw(request.raw);
      if (!page) return reply.code(404).send();
      reply.headers(pageHeaders(request.headers.cookie));
      for (const [name, value] of page.headers) reply.header(name, value);
      return reply
        .code(page.status)
        .send(page.body && Readable.fromWeb(page.body as ReadableStream));
    } catch (error) {
      request.log.error(error, `page ${request.url}`);
      return reply.code(500).header('Cache-Control', 'no-store').send();
    }
  });
};

/**
 * A page is the same for every visitor and every device, so a proxy may keep it
 * for a minute. Who is signed in and which language somebody chose are cookies.
 */
function pageHeaders(cookies = ''): Record<string, string> {
  const isPersonal = cookies
    .split('; ')
    .some((one) => one.startsWith(`${SESSION_COOKIE}=`));
  return {
    'Cache-Control': isPersonal
      ? 'private, no-store'
      : 'public, max-age=0, s-maxage=60, stale-while-revalidate=600',
    Vary: 'Cookie',
  };
}
