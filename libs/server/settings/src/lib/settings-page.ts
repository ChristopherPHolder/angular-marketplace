import { Context, Effect, Layer } from 'effect';
import { HttpRouter } from 'effect/http';
import { HttpApiMiddleware } from 'effect/http-api';
import { Domain, domains } from '@marketplace/server/domains';
import { NotFound, refusals } from '@marketplace/server/http';
import { CurrentMarket } from '@marketplace/server/open-market';
import {
  CurrentVisitor,
  Visitor,
  allowedTo,
  can,
  signedIn,
} from '@marketplace/server/session';

const DOMAINS: ReadonlyMap<string, Domain> = new Map(
  domains.map((domain) => [domain.module, domain]),
);
/** The people who run a market work on the same settings. */
const FOR_STAFF = ['studio', 'analytics', 'operations', 'platform'];

/** The page of the app somebody has open, with whose settings it shows them. */
export interface SettingsPage {
  /** `<area>/<domain>/<page>` */
  readonly path: string;
  /** Such as `reply-templates`. */
  readonly name: string;
  readonly isForStaff: boolean;
  /** What is saved belongs to this market and to them. */
  readonly key: string;
}

export class CurrentPage extends Context.Service<CurrentPage, SettingsPage>()(
  'marketplace/server/settings/CurrentPage',
) {}

/**
 * Only what is in the plan exists, and whoever may only look at a page can't
 * change it. Asked before anybody reads what was sent.
 */
export class OnPage extends HttpApiMiddleware.Service<
  OnPage,
  { provides: CurrentPage; requires: CurrentMarket | CurrentVisitor }
>()('marketplace/server/settings/OnPage', { error: refusals }) {
  static readonly layer = Layer.succeed(OnPage, (settings, { endpoint }) =>
    Effect.gen(function* () {
      const { params } = yield* HttpRouter.RouteContext;
      const { area = '', domain: domainName, page: name = '' } = params;
      const domain = DOMAINS.get(`${area}/${domainName}`);
      if (!domain?.pages.includes(name)) return yield* new NotFound();
      const isShared = domain.access === 'permission';
      // Everybody has settings of their own where no permission is needed.
      const visitor = yield* isShared
        ? allowedTo(endpoint.method === 'GET' ? domain.view : domain.manage)
        : signedIn;
      const market = yield* CurrentMarket;
      const path = `${domain.module}/${name}`;
      const isForStaff = FOR_STAFF.includes(area);
      const owner = isForStaff ? '' : ownerOf(visitor, isShared);
      return yield* Effect.provideService(settings, CurrentPage, {
        path,
        name,
        isForStaff,
        key: [market.name, path, owner].join(),
      });
    }),
  );
}

/** Every page somebody can open, and whether what they save there counts. */
export const pagesFor = (visitor: Visitor) =>
  domains.flatMap(({ module, access, view, manage, pages }) => {
    const isShared = access === 'permission';
    if (isShared && !can(visitor, view)) return [];
    const [area, domain] = module.split('/');
    const mayChange = !isShared || can(visitor, manage);
    return { area, domain, pages, mayChange };
  });

const ownerOf = ({ user, sellerId }: Visitor, isOfSeller: boolean) =>
  isOfSeller && sellerId ? `seller ${sellerId}` : `person ${user?.id}`;
