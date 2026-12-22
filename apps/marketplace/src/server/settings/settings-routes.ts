import { Request, Router, json } from 'express';
import { HttpError } from '../http/http-error';
import { Body, readBody } from '../http/read';
import { Domain, domains } from '../registry/domains';
import { Visitor, requirePermission } from '../session/visitor';

const DOMAINS: ReadonlyMap<string, Domain> = new Map(
  domains.map((domain) => [domain.module, domain]),
);

/**
 * `/settings/<area>/<domain>/<page>` of one market. In memory, and never more
 * than one object per page in the plan.
 */
export function settingsRoutes(
  visitorOf: (request: Request) => Visitor,
): Router {
  const routes = Router();
  const saved = new Map<string, Body>();

  routes.get('/:area/:domain/:page', (request, response) => {
    const { domain, name } = find(request);
    requirePermission(visitorOf(request), domain.view);
    response.json(saved.get(name) ?? {});
  });

  routes.put(
    '/:area/:domain/:page',
    // Asked first, so nobody without access can make us read a body.
    (request, _response, next) => {
      requirePermission(visitorOf(request), find(request).domain.manage);
      next();
    },
    json({ limit: '64kb' }),
    (request, response) => {
      const settings = readBody(request.body);
      saved.set(find(request).name, settings);
      response.json(settings);
    },
  );

  return routes;
}

function find(request: Request): { domain: Domain; name: string } {
  const { area, domain: name, page } = request.params;
  const domain = DOMAINS.get(`${area}/${name}`);
  if (!domain?.pages.includes(page)) {
    throw new HttpError(404, "This doesn't exist");
  }
  return { domain, name: `${domain.module}/${page}` };
}
