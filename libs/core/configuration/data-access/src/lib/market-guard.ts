import { inject } from '@angular/core';
import { CanMatchFn, RedirectCommand, Router } from '@angular/router';
import { ApiError } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ConfigurationLoader } from './configuration-loader';

/** Where somebody ends up who asks for a market that doesn't exist. */
export const NOT_FOUND_PATH = 'not-found';

/**
 * Loads the market in the address before anything inside it is matched:
 *
 * ```ts
 * { path: 'not-found', component: NotFound },
 * { path: ':market', canMatch: [marketGuard], children: [...] },
 * ```
 *
 * It has to be `canMatch`: the guards of the pages inside ask what this market
 * switched on, and they run before any `canActivate`.
 */
export const marketGuard: CanMatchFn = async (_route, [first]) => {
  const router = inject(Router);
  const store = inject(MarketStore);
  const loader = inject(ConfigurationLoader);
  const navigation = router.currentNavigation()?.id;
  const market = first?.path;

  // Without this, an app that forgot the page would redirect here forever.
  if (!market || market === NOT_FOUND_PATH) return false;
  if (!/^[a-z0-9-]+$/.test(market)) return toNotFound(router);
  try {
    const configuration = await loader.load(market);
    // Somebody may have gone to another market while this one was loading.
    if (router.currentNavigation()?.id !== navigation) return false;
    // This runs on every navigation. Using the market again would undo what the
    // visitor changed since, such as the language.
    if (store.configuration().market !== market) store.use(configuration);
    return true;
  } catch (error) {
    if (error instanceof ApiError && error.isMissing) return toNotFound(router);
    throw error;
  }
};

/** Keeps the address, so a typing mistake can be corrected. */
function toNotFound(router: Router): RedirectCommand {
  return new RedirectCommand(router.createUrlTree(['/', NOT_FOUND_PATH]), {
    skipLocationChange: true,
  });
}
