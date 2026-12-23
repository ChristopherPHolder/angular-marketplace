import { Service, computed, inject, resource } from '@angular/core';
import { PageBlock } from '@marketplace/core/areas/util';
import { NavigationItem } from '@marketplace/core/configuration/util';
import {
  BuildingBlocks,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';

/** The menu of a market, which every frame draws in its own way. */
@Service()
export class MenuStore {
  private readonly blocks = inject(BuildingBlocks);
  private readonly draft = inject(StudioDraft);
  private readonly all = resource({ loader: () => this.blocks.all() });

  readonly items = computed(
    (): readonly NavigationItem[] =>
      this.draft.configuration()?.navigation ?? [],
  );
  /** What a line can lead to: pages for buyers and sellers that open by themselves. */
  readonly pages = computed((): readonly PageBlock[] => {
    if (!this.all.hasValue()) return [];
    return this.all.value().pages.filter(({ path, about, isForStaff }) => {
      const opensByItself = path !== undefined && !about;
      return opensByItself && !isForStaff;
    });
  });
  readonly isReady = computed(() => this.all.hasValue());

  use(items: readonly NavigationItem[]): void {
    this.draft.edit({ navigation: items });
  }

  add(path: string): void {
    const page = this.pageAt(path);
    if (!page) return;
    this.use([...this.items(), { label: page.label, ...leadingTo(page) }]);
  }

  change(index: number, changes: Partial<NavigationItem>): void {
    this.use(
      this.items().map((item, at) =>
        at === index ? { ...item, ...changes } : item,
      ),
    );
  }

  /** The line goes away with the part of the business its page belongs to. */
  lead(index: number, path: string): void {
    const page = this.pageAt(path);
    if (page) this.change(index, leadingTo(page));
  }

  remove(index: number): void {
    this.use(this.items().filter((_, at) => at !== index));
  }

  pageAt(path: string): PageBlock | undefined {
    return this.pages().find((page) => page.path === path);
  }
}

const leadingTo = ({ path = '', module }: PageBlock) => ({ path, module });
