import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import {
  GuideLoader,
  GuideRepository,
} from '@marketplace/entities/guide/data-access';
import { Guide, GuideDraft } from '@marketplace/entities/guide/model';

/** Advice that helps people choose. */
@Service()
export class GuidesStore {
  private readonly guidesLoader = inject(GuideLoader);
  private readonly repository = inject(GuideRepository);
  private readonly version = signal(0);

  /** Guides, a page at a time. Loads again when something changed here. */
  list(
    request: () => ListRequest = () => ({}),
  ): ResourceRef<Page<Guide> | undefined> {
    return this.guidesLoader.list(() => {
      this.version();
      return { ...request() };
    });
  }

  one(id: () => string | undefined): ResourceRef<Guide | undefined> {
    return this.guidesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async publish(draft: GuideDraft): Promise<Guide> {
    const guide = await this.repository.create(draft);
    this.refresh();
    return guide;
  }

  async change(id: string, changes: Partial<GuideDraft>): Promise<Guide> {
    const guide = await this.repository.change(id, changes);
    this.refresh();
    return guide;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }
}
