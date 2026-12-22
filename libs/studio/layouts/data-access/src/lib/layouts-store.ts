import {
  Service,
  Signal,
  computed,
  inject,
  resource,
  signal,
} from '@angular/core';
import {
  Options,
  PageConfiguration,
} from '@marketplace/core/configuration/util';
import {
  LayoutKind,
  OptionsDeclaration,
  SLOT_NAMES,
} from '@marketplace/core/layout/util';
import {
  BuildingBlocks,
  LayoutBlock,
  MarketsStore,
  PageKind,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';
import {
  ArrangedPage,
  countWidgets,
  findTemplate,
  fitSlots,
  nameOfTemplate,
} from './arranged-page';

const NOTHING_YET: PageConfiguration = { template: '', slots: {} };

/** The frame of a market, and what goes where on its pages. */
@Service()
export class LayoutsStore {
  private readonly blocks = inject(BuildingBlocks);
  private readonly draft = inject(StudioDraft);
  private readonly markets = inject(MarketsStore);
  private readonly all = resource({ loader: () => this.blocks.all() });
  private readonly layouts = computed(() =>
    this.all.hasValue() ? this.all.value().layouts : [],
  );
  private readonly opened = signal<string | undefined>(undefined);

  readonly error = computed(() => this.draft.error() ?? this.all.error());
  readonly isLoaded = computed(
    () => this.all.hasValue() && Boolean(this.draft.configuration()),
  );

  /** Those that buyers and sellers see. */
  readonly pages = computed((): readonly ArrangedPage[] => {
    const market = this.draft.configuration();
    if (!market || !this.all.hasValue()) return [];
    return this.all
      .value()
      .pages.filter(({ isForStaff }) => !isForStaff)
      .map((block) => {
        const configuration = market.pages[block.name];
        return {
          block,
          configuration,
          template:
            configuration && findTemplate(this.layouts(), configuration),
          widgets: countWidgets(configuration?.slots ?? {}),
          isOn: market.modules.includes(block.module),
        };
      });
  });
  /** The one somebody works on. The preview beside it shows the same one. */
  readonly page = computed(() => {
    const pages = this.pages();
    const name = this.opened();
    return pages.find(({ block }) => block.name === name) ?? pages[0];
  });
  readonly configuration = computed(
    () => this.page()?.configuration ?? NOTHING_YET,
  );
  /** Decides which places there are. */
  readonly kind = computed((): PageKind => {
    const page = this.page();
    const kind = page?.template?.kind ?? page?.block.kind;
    return kind && kind !== 'frame' && kind !== 'arrangement'
      ? kind
      : 'landing';
  });
  readonly places = computed(() => SLOT_NAMES[this.kind()]);

  readonly frames = computed(() => this.layoutsOf('frame'));
  readonly arrangements = computed(() => this.layoutsOf('arrangement'));
  readonly frame = computed(() => this.draft.configuration()?.frame ?? '');
  readonly frameOptions = computed(
    () => this.draft.configuration()?.frameOptions ?? {},
  );

  readonly arePagesEdited = computed(() => this.draft.isEdited('pages'));
  readonly arePagesWaiting = computed(() =>
    this.draft.waiting().includes('pages'),
  );
  readonly isFrameEdited = computed(() =>
    this.draft.isEdited('frame', 'frameOptions'),
  );
  readonly isFrameWaiting = computed(() =>
    this.draft
      .waiting()
      .some((section) => section === 'frame' || section === 'frameOptions'),
  );

  layoutsOf(kind: LayoutKind): readonly LayoutBlock[] {
    return this.layouts().filter((layout) => layout.kind === kind);
  }

  /** As in the configuration. Something that isn't there opens the first one. */
  open(page: string | undefined): void {
    this.opened.set(page);
  }

  /** What can be chosen about a layout, `null` when that is nothing. Call it where `inject()` works. */
  options(
    layout: () => Pick<LayoutBlock, 'kind' | 'name'> | undefined,
  ): Signal<OptionsDeclaration | null | undefined> {
    const wanted = computed(layout, {
      equal: (one, other) =>
        one?.kind === other?.kind && one?.name === other?.name,
    });
    const declaration = resource({
      params: wanted,
      loader: async ({ params }) =>
        (await this.blocks.layoutOptions(params.kind, params.name)) ?? null,
    });
    return computed(() =>
      declaration.hasValue() ? declaration.value() : undefined,
    );
  }

  /**
   * Where the page that is open can be seen, with something it can be about.
   * Missing when there is no such thing. Call it where `inject()` works.
   */
  address(): Signal<string | undefined> {
    const example = this.markets.example(() => this.page()?.block.about);
    return computed(() => {
      const { path, about } = this.page()?.block ?? {};
      if (!about || path === undefined) return path;
      return example() && `${path}/${example()}`;
    });
  }

  /** Something about the page that is open. */
  change(changes: Partial<PageConfiguration>): void {
    const pages = this.draft.configuration()?.pages;
    const page = this.page();
    if (!pages || !page) return;
    const changed = { ...this.configuration(), ...changes };
    this.draft.edit({ pages: { ...pages, [page.block.name]: changed } });
  }

  /** Everything stays on the page. Options belong to a template, so they don't. */
  chooseTemplate(template: LayoutBlock): void {
    const pages = this.draft.configuration()?.pages;
    const page = this.page();
    if (!pages || !page) return;
    const { slots, interactions } = this.configuration();
    const changed: PageConfiguration = {
      template: nameOfTemplate(this.layouts(), template),
      slots: fitSlots(slots, template.kind as PageKind),
      ...(interactions && { interactions }),
    };
    this.draft.edit({ pages: { ...pages, [page.block.name]: changed } });
  }

  chooseFrame(frame: string): void {
    if (frame === this.frame()) return;
    this.draft.edit({ frame, frameOptions: {} });
  }

  changeFrame(frameOptions: Options): void {
    this.draft.edit({ frameOptions });
  }

  savePages(): Promise<void> {
    return this.draft.save('pages');
  }

  saveFrame(): Promise<void> {
    return this.draft.save('frame', 'frameOptions');
  }

  undoPages(): void {
    this.draft.undo('pages');
  }

  undoFrame(): void {
    this.draft.undo('frame', 'frameOptions');
  }

  reload(): void {
    this.draft.reload();
    this.all.reload();
  }
}
