import {
  ResourceRef,
  Service,
  computed,
  inject,
  resource,
  signal,
} from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import {
  MarketConfiguration,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import {
  MarketsStore,
  Preset,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';

/** What a market can take over from a preset, and leave out. */
export const PRESET_PARTS = ['frame', 'pages', 'interactions'] as const;
export type PresetPart = (typeof PRESET_PARTS)[number];

/** The sections of a configuration that a preset changes. */
export const PRESET_SECTIONS = [
  'frame',
  'frameOptions',
  'pages',
  'interactions',
] as const;

/** Whole looks, and trying them on the draft. */
@Service()
export class PresetsStore {
  private readonly draft = inject(StudioDraft);
  private readonly all = inject(MarketsStore).presets();
  /** Missing while they load. */
  readonly presets = computed(() =>
    this.all.hasValue() ? this.all.value() : undefined,
  );
  readonly error = this.all.error;

  private readonly tried = signal<string | undefined>(undefined);
  private readonly parts = signal<readonly PresetPart[]>(PRESET_PARTS);

  /** The one being tried, or else the one the market looks like already. */
  readonly current = computed((): Preset | undefined => {
    const presets = this.presets() ?? [];
    const tried = presets.find(({ name }) => name === this.tried());
    const isTrying = tried && this.draft.isEdited(...PRESET_SECTIONS);
    return isTrying ? tried : presets.find((preset) => this.isInUse(preset));
  });

  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);

  /** What was kept for a page. An empty object when nobody changed anything. */
  settings(
    page: string,
  ): ResourceRef<Readonly<Record<string, unknown>> | undefined> {
    const path = this.settingsPath(page);
    return resource({
      id: path,
      loader: () => this.api.get<Readonly<Record<string, unknown>>>(path),
    });
  }

  async keep(
    page: string,
    values: Readonly<Record<string, unknown>>,
  ): Promise<void> {
    await this.api.put(this.settingsPath(page), values);
  }

  private settingsPath(page: string): string {
    const { market } = this.market.configuration();
    return `markets/${market}/settings/studio/presets/${page}`;
  }

  takes(part: PresetPart): boolean {
    return this.parts().includes(part);
  }

  /** Shows in the preview, and nobody else sees it before it is saved. */
  try(name: string): void {
    this.tried.set(name);
    this.apply();
  }

  take(part: PresetPart, isTaken: boolean): void {
    this.parts.set(
      PRESET_PARTS.filter((one) => (one === part ? isTaken : this.takes(one))),
    );
    if (this.current()?.name === this.tried()) this.apply();
  }

  private apply(): void {
    const preset = this.presets()?.find(({ name }) => name === this.tried());
    // Nothing is left of the one that was tried before.
    this.draft.undo(...PRESET_SECTIONS);
    const saved = this.draft.configuration();
    if (!preset || !saved) return;
    const { frame, frameOptions, pages, interactions } = lookOf(
      saved,
      preset,
      this.parts(),
    );
    this.draft.edit({ frame, frameOptions, pages, interactions });
  }

  private isInUse(preset: Preset): boolean {
    const now = this.draft.configuration();
    if (!now) return false;
    const look = lookOf(now, preset, PRESET_PARTS);
    return PRESET_SECTIONS.every(
      (section) =>
        JSON.stringify(look[section]) === JSON.stringify(now[section]),
    );
  }
}

/** Pages the preset knows are replaced as a whole, the others stay. */
function lookOf(
  market: MarketConfiguration,
  { configuration }: Preset,
  parts: readonly PresetPart[],
): MarketConfiguration {
  const { frame, frameOptions, pages, interactions } =
    mergeConfiguration(configuration);
  return {
    ...market,
    ...(parts.includes('frame') && { frame, frameOptions }),
    ...(parts.includes('pages') && { pages: { ...market.pages, ...pages } }),
    ...(parts.includes('interactions') && {
      interactions: { ...market.interactions, ...interactions },
    }),
  };
}
