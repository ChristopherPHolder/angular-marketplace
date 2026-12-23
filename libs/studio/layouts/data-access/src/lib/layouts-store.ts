import {
  Service,
  Signal,
  computed,
  inject,
  resource,
  signal,
} from '@angular/core';
import { PageKind } from '@marketplace/core/areas/util';
import {
  Options,
  PageConfiguration,
} from '@marketplace/core/configuration/util';
import {
  LayoutKind,
  OptionsDeclaration,
  SLOT_NAMES,
  Viewer,
  fitSlots,
} from '@marketplace/core/layout/util';
import {
  BuildingBlocks,
  LayoutBlock,
  MarketsStore,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';
import {
  ArrangedPage,
  countWidgets,
  findTemplate,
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
    () =>
      this.all.hasValue() &&
      Boolean(this.draft.configuration()) &&
      !this.start.isLoading(),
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
  private readonly openPage = computed(() => {
    const pages = this.pages();
    const name = this.opened();
    return pages.find(({ block }) => block.name === name) ?? pages[0];
  });
  private readonly start = resource({
    params: () => this.openPage()?.block.name,
    loader: ({ params }) => this.blocks.pageStart(params),
  });
  /**
   * The one somebody works on. The preview beside it shows the same one. One that
   * nobody arranged is there as it starts, so people change what they see.
   */
  readonly page = computed((): ArrangedPage | undefined => {
    const page = this.openPage();
    const start = this.start.hasValue() ? this.start.value() : undefined;
    if (!page || page.configuration || !start) return page;
    return {
      ...page,
      configuration: start,
      template: findTemplate(this.layouts(), start),
      widgets: countWidgets(start.slots),
    };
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

  /** Who the previews are drawn for. */
  readonly viewer = signal<Viewer>({});

  readonly frames = computed(() => this.layoutsOf('frame'));
  readonly arrangements = computed(() => this.layoutsOf('arrangement'));
  readonly frame = computed(() => this.draft.configuration()?.frame ?? '');
  readonly frameOptions = computed(
    () => this.draft.configuration()?.frameOptions ?? {},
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
      slots: fitSlots(slots, SLOT_NAMES[template.kind as PageKind]),
      ...(interactions && { interactions }),
    };
    this.draft.edit({ pages: { ...pages, [page.block.name]: changed } });
  }

  /** The page looks like another one then. What fits nowhere joins `main`. */
  arrangeLike(page: string): void {
    const { template, options, slots } =
      this.pages().find(({ block }) => block.name === page)?.configuration ??
      NOTHING_YET;
    if (!template) return;
    const kind = findTemplate(this.layouts(), { template, slots })?.kind;
    const isSameKind = kind === this.kind();
    this.change(
      isSameKind
        ? { template, options, slots }
        : { slots: fitSlots(slots, this.places()) },
    );
  }

  /** As the page starts by itself, without anything the market chose. */
  startOver(): void {
    const pages = this.draft.configuration()?.pages;
    const name = this.page()?.block.name;
    if (!pages || !name) return;
    const others = Object.entries(pages).filter(([page]) => page !== name);
    this.draft.edit({ pages: Object.fromEntries(others) });
  }

  chooseFrame(frame: string): void {
    if (frame === this.frame()) return;
    this.draft.edit({ frame, frameOptions: {} });
  }

  changeFrame(frameOptions: Options): void {
    this.draft.edit({ frameOptions });
  }

  reload(): void {
    this.draft.reload();
    this.all.reload();
  }
}
