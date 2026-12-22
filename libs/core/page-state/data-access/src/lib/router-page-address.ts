import { isPlatformServer } from '@angular/common';
import {
  DestroyRef,
  PLATFORM_ID,
  Service,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import {
  ActivatedRoute,
  NavigationEnd,
  NavigationStart,
  Params,
  Router,
} from '@angular/router';
import {
  AddressParams,
  PageAddress,
  withChanges,
} from '@marketplace/core/page-state/util';

type Changes = Readonly<Record<string, string | undefined>>;

/** How long people may go on before the address follows, in milliseconds. */
const PATIENCE = 150;

/**
 * Widgets change the address at the same moment without knowing each other. Two
 * navigations at once would cancel each other, so what they want is collected
 * and goes there together. Until then everybody already sees it here.
 */
@Service({ autoProvided: false })
export class RouterPageAddress extends PageAddress {
  private readonly router = inject(Router);
  private readonly isServer = isPlatformServer(inject(PLATFORM_ID));
  /** At the root, where the parameters behind the question mark are the same. */
  private readonly written = toSignal(inject(ActivatedRoute).queryParams, {
    requireSync: true,
  });
  /** Changed here, and not in the address yet. */
  private readonly waiting = signal<Changes>({});
  private timer: ReturnType<typeof setTimeout> | undefined;

  override readonly params = computed(() =>
    withChanges(firstOfEach(this.written()), this.waiting()),
  );

  constructor() {
    super();
    this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event instanceof NavigationStart) {
        // What was chosen on this page has no meaning on the next one.
        if (pathOf(event.url) !== pathOf(this.router.url)) this.forget();
      } else if (event instanceof NavigationEnd) {
        // Another navigation may have come first, such as a new filter.
        if (Object.keys(this.waiting()).length) this.follow();
      }
    });
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  override change(changes: Changes): void {
    this.waiting.update((waiting) => ({ ...waiting, ...changes }));
    if (!this.isServer) this.follow();
  }

  private follow(): void {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => void this.write(), PATIENCE);
  }

  private forget(): void {
    clearTimeout(this.timer);
    this.waiting.set({});
  }

  private async write(): Promise<void> {
    const changes = this.waiting();
    const address = this.router.parseUrl(this.router.url);
    address.queryParams = withChanges(address.queryParams, changes);
    const isThere = await this.router.navigateByUrl(address, {
      replaceUrl: true,
      scroll: 'manual',
    });
    // `null` says that the address was right already.
    if (isThere === false) return;
    // Somebody may have gone on in the meantime.
    this.waiting.update((waiting) =>
      Object.fromEntries(
        Object.entries(waiting).filter(
          ([name, value]) => value !== changes[name],
        ),
      ),
    );
  }
}

const pathOf = (url: string) => url.split(/[?#]/)[0];

const firstOfEach = (params: Params): AddressParams =>
  Object.fromEntries(
    Object.entries(params).map(([name, value]) => [
      name,
      String(Array.isArray(value) ? value[0] : value),
    ]),
  );
