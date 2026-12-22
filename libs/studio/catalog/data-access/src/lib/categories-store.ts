import { Service, computed, inject } from '@angular/core';
import {
  CategoryLoader,
  CategoryRepository,
} from '@marketplace/entities/category/data-access';
import { Category, CategoryDraft } from '@marketplace/entities/category/model';

/** A category with everything in it. */
export interface CategoryNode {
  readonly value: string;
  readonly label: string;
  readonly category: Category;
  readonly children: readonly CategoryNode[];
}

/** The way buyers find things. Changes are for everybody at once, not for the draft. */
@Service()
export class CategoriesStore {
  private readonly repository = inject(CategoryRepository);
  private readonly loading = inject(CategoryLoader).list(() => ({
    pageSize: 100,
    sort: 'position',
  }));

  readonly error = this.loading.error;
  readonly isLoaded = computed(() => this.loading.hasValue());
  readonly categories = computed((): readonly Category[] =>
    this.loading.hasValue() ? this.loading.value().items : [],
  );
  readonly tree = computed(() => this.nodesBelow(undefined, new Set()));

  /** In the order buyers see them. */
  below(parent: string | undefined): readonly Category[] {
    const all = this.categories();
    const isThere = (id: string | undefined) =>
      all.some((one) => one.id === id);
    return all
      .filter(({ parentId }) =>
        // What lost its parent comes to the top, or nobody could reach it.
        parent ? parentId === parent : !isThere(parentId),
      )
      .toSorted((one, other) => one.position - other.position);
  }

  /** Where it can go: anywhere but into itself. */
  homesFor(category: string | undefined): readonly Category[] {
    const inside = new Set<string>();
    const collect = (id: string) => {
      if (inside.has(id)) return;
      inside.add(id);
      this.below(id).forEach((one) => collect(one.id));
    };
    if (category) collect(category);
    return this.categories().filter(({ id }) => !inside.has(id));
  }

  async save(id: string, changes: Partial<CategoryDraft>): Promise<void> {
    const changed = await this.repository.change(id, changes);
    this.loading.update(
      (page) =>
        page && {
          ...page,
          items: page.items.map((one) => (one.id === id ? changed : one)),
        },
    );
  }

  /** @returns its id */
  async add(name: string, path: string, parentId?: string): Promise<string> {
    const { id } = await this.repository.create({
      name,
      path,
      parentId,
      types: [],
      featured: false,
      position: this.below(parentId).length + 1,
      status: 'hidden',
    });
    this.loading.reload();
    return id;
  }

  async remove(id: string): Promise<void> {
    await this.repository.remove(id);
    this.loading.reload();
  }

  /** Saves only those that stand somewhere else now. */
  async sort(categories: readonly Category[]): Promise<void> {
    const moved = categories
      .map(({ id, position }, index) => ({
        id,
        before: position,
        position: index + 1,
      }))
      .filter(({ before, position }) => before !== position);
    await Promise.all(
      moved.map(({ id, position }) => this.repository.change(id, { position })),
    );
    this.loading.reload();
  }

  reload(): void {
    this.loading.reload();
  }

  private nodesBelow(
    parent: string | undefined,
    above: ReadonlySet<string>,
  ): readonly CategoryNode[] {
    return this.below(parent)
      .filter(({ id }) => !above.has(id))
      .map((category) => ({
        value: category.id,
        label: category.name,
        category,
        children: this.nodesBelow(
          category.id,
          new Set([...above, category.id]),
        ),
      }));
  }
}
