import { Service, computed, inject, resource } from '@angular/core';
import { ModuleBlock } from '@marketplace/core/areas/util';
import {
  Blocks,
  BuildingBlocks,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';

/** A part of the business, and what the draft makes of it. */
export interface MarketModule {
  readonly block: ModuleBlock;
  readonly isOn: boolean;
  /** It is on in the draft and off for visitors, or the other way around. */
  readonly isChanged: boolean;
  /** Parts that are on and don't work without it. */
  readonly neededBy: readonly ModuleBlock[];
}

/** Which parts of the business a market has. The backend names all of them, also what is always on. */
@Service()
export class ModulesStore {
  private readonly blocks = inject(BuildingBlocks);
  private readonly draft = inject(StudioDraft);
  private readonly all = resource({ loader: () => this.blocks.all() });

  private readonly on = computed(
    () => new Set(this.draft.configuration()?.modules),
  );
  /** Missing while it loads. */
  readonly modules = computed((): readonly MarketModule[] | undefined => {
    const published = this.draft.published()?.modules;
    if (!this.all.hasValue() || !published) return undefined;
    const on = this.on();
    const { modules } = this.all.value();
    return modules.map((block) => ({
      block,
      isOn: on.has(block.name),
      isChanged: on.has(block.name) !== published.includes(block.name),
      neededBy: needing(block.name, modules).filter(({ name }) => on.has(name)),
    }));
  });
  readonly error = computed(() => this.draft.error() ?? this.all.error());

  find(name: string | undefined): MarketModule | undefined {
    return this.modules()?.find(({ block }) => block.name === name);
  }

  /** The pages and widgets it brings, for buyers and sellers. */
  partsOf(module: string): Pick<Blocks, 'pages' | 'widgets'> {
    if (!this.all.hasValue()) return { pages: [], widgets: [] };
    const { pages, widgets } = this.all.value();
    return {
      pages: pages.filter((page) => page.module === module && !page.isForStaff),
      widgets: widgets.filter((widget) => widget.module === module),
    };
  }

  /** Along with what it needs, or with everything that needs it. */
  switch(name: string, isOn: boolean): void {
    if (!this.all.hasValue()) return;
    const { modules } = this.all.value();
    const along = isOn ? neededFor(name, modules) : needing(name, modules);
    const changed = new Set(this.on());
    for (const module of [name, ...along.map((one) => one.name)]) {
      if (isOn) changed.add(module);
      else changed.delete(module);
    }
    // In the order of the plan, so switching something back is no change.
    const before = this.draft.published()?.modules ?? [];
    const added = [...changed].filter((one) => !before.includes(one));
    this.draft.edit({
      modules: [...before.filter((one) => changed.has(one)), ...added],
    });
  }

  reload(): void {
    this.draft.reload();
    this.all.reload();
  }
}

type Modules = readonly ModuleBlock[];

/** Everything it doesn't work without, and what those need. */
const neededFor = (name: string, modules: Modules) =>
  follow(
    name,
    ({ uses }) => modules.filter(({ name }) => uses?.includes(name)),
    modules,
  );

/** Everything that doesn't work without it, and what needs those. */
const needing = (name: string, modules: Modules) =>
  follow(
    name,
    ({ name }) => modules.filter(({ uses }) => uses?.includes(name)),
    modules,
  );

function follow(
  start: string,
  next: (module: ModuleBlock) => Modules,
  modules: Modules,
): Modules {
  const found = new Set<ModuleBlock>();
  const visit = (module: ModuleBlock | undefined) => {
    for (const one of module ? next(module) : []) {
      if (one.name === start || found.has(one)) continue;
      found.add(one);
      visit(one);
    }
  };
  visit(modules.find(({ name }) => name === start));
  return [...found];
}
