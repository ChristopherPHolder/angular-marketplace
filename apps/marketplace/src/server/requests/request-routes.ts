import { Request, Router, json } from 'express';
import { Page, fromQueryParams } from '@marketplace/core/api/util';
import { HttpError } from '../http/http-error';
import { RateLimiter } from '../http/rate-limiter';
import { queryText, readBody, readText } from '../http/read';
import { domains } from '../registry/domains';
import { Visitor, requireSignedIn } from '../session/visitor';
import { RequestStore, SentRequest } from './request-store';

const PAGE_SIZE = 24;
const TEN_MINUTES = 10 * 60 * 1000;
const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const MODULES: ReadonlySet<string> = new Set(
  domains.map(({ module }) => module),
);

export interface RequestRoutesOptions {
  readonly market: string;
  readonly store: RequestStore;
  readonly visitorOf: (request: Request) => Visitor;
}

/** `/requests`: asking for a test drive or a quote, and what became of it. */
export function requestRoutes(options: RequestRoutesOptions): Router {
  const { market, store, visitorOf } = options;
  const routes = Router();
  const perSender = new RateLimiter(30, TEN_MINUTES);

  routes.get('/', (request, response) => {
    const { user } = requireSignedIn(visitorOf(request));
    const { page = 1, pageSize = PAGE_SIZE } = fromQueryParams(request.query);
    const kind = queryText(request.query['kind']);
    const found = store.of(market, user.id, kind);
    const start = (page - 1) * pageSize;
    const answer: Page<SentRequest> = {
      items: found.slice(start, start + pageSize),
      total: found.length,
      page,
      pageSize,
    };
    response.json(answer);
  });

  // Asking doesn't take an account. Only reading it back does.
  routes.post('/', json({ limit: '32kb' }), (request, response) => {
    const personId = visitorOf(request).user?.id;
    const sender = personId ?? request.ip ?? '';
    if (perSender.isBlocked(sender)) {
      throw new HttpError(429, 'Too many attempts. Try again later');
    }
    const body = readBody(request.body);
    const kind = readText(body, 'kind');
    if (!isKind(kind)) throw new HttpError(422, 'Nobody answers this here');
    const sent = store.add(market, personId, {
      kind,
      about: body['about'] ? readText(body, 'about') : undefined,
      answers: readBody(body['answers']),
    });
    perSender.count(sender);
    response.status(201).json(sent);
  });

  return routes;
}

/** `<area>/<domain>/<form>`, of a domain that exists. */
function isKind(kind: string): boolean {
  const [area, domain, form, ...rest] = kind.split('/');
  return (
    MODULES.has(`${area}/${domain}`) && NAME.test(form ?? '') && !rest.length
  );
}
