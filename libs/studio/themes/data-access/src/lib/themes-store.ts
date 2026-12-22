import { Service, computed, inject } from '@angular/core';
import {
  Theme,
  ThemeName,
  findContrastProblems,
  readTheme,
} from '@marketplace/core/theming/util';
import {
  MarketsStore,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';

/** Colors, corners and letters of the draft. */
@Service()
export class ThemesStore {
  private readonly draft = inject(StudioDraft);
  private readonly markets = inject(MarketsStore);

  readonly isLoaded = computed(() => this.draft.configuration() !== undefined);
  /** Only what the market chose. Everything else follows from the app. */
  readonly theme = computed(
    () => readTheme(this.draft.configuration()?.theme ?? {}).theme,
  );
  /** What people with weaker eyesight couldn't read. It can't be published like that. */
  readonly problems = computed(() => findContrastProblems(this.theme()));

  /** An empty text gives it back to the app. */
  set(name: ThemeName, value: string): void {
    const theme = { ...this.draft.configuration()?.theme };
    if (value) theme[name] = value;
    else delete theme[name];
    this.use(theme);
  }

  use(theme: Theme | Readonly<Record<string, string>>): void {
    this.draft.edit({ theme: { ...theme } as Record<string, string> });
  }

  /** The looks of the other markets, to borrow from. Call it where `inject()` works. */
  others() {
    const markets = this.markets.markets();
    return computed(() =>
      markets.hasValue()
        ? (markets.value() ?? []).filter(
            ({ market }) => market !== this.draft.market(),
          )
        : [],
    );
  }
}
