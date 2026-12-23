import { Service, computed, inject, signal } from '@angular/core';
import {
  STANDARD_COLORS,
  Theme,
  ThemeName,
  atNight,
  byDay,
  findContrastProblems,
  hasNight,
  readTheme,
} from '@marketplace/core/theming/util';
import {
  MarketsStore,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';
import { fixAllContrasts } from './fix-contrast';
import { forTheNight, paletteFrom } from './palette';

/** People whose device is dark see the colors for the night, if there are any. */
export type TimeOfDay = 'day' | 'night';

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

  /** What somebody works on. The preview beside it shows the same. */
  readonly time = signal<TimeOfDay>('day');
  readonly hasNight = computed(() => hasNight(this.theme()));
  /** Just as people see it then, without the colors for the other half of the day. */
  readonly shown = computed(() =>
    this.time() === 'night' ? atNight(this.theme()) : byDay(this.theme()),
  );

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

  /** These colors instead of those before. Corners and letters stay. */
  paint(colors: Theme): void {
    this.use({ ...this.theme(), ...colors });
  }

  /** From the main color, so both halves of the day belong together. */
  addNight(): void {
    const main =
      this.theme()['color-primary'] ?? STANDARD_COLORS['color-primary'];
    this.paint(forTheNight(paletteFrom(main, { mood: 'dark' })));
    this.time.set('night');
  }

  removeNight(): void {
    this.use(byDay(this.theme()));
    this.time.set('day');
  }

  makeReadable(): void {
    this.use(fixAllContrasts(this.theme()));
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
