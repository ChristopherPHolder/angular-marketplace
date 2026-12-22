import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { injectListing } from '@marketplace/product/basics/data-access';
import { CellPipe, Frame } from '@marketplace/product/basics/ui';
import { FAMILY_TREE } from '../family-tree-options';
import { everybodyIn, growTree, repeatedIn } from '../grow-tree';

/** Where it comes from, generation by generation. Press a name to know more. */
@Component({
  selector: 'product-family-tree-widget',
  imports: [Button, CellPipe, Frame, NgTemplateOutlet, TextPipe],
  templateUrl: './family-tree-widget.html',
  styleUrl: './family-tree-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class FamilyTreeWidget {
  protected readonly options = FAMILY_TREE.read(injectWidget().options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.tree() !== undefined,
  );

  private readonly lines = computed(() =>
    this.listing.lines(this.options.field),
  );
  protected readonly tree = computed(() =>
    growTree(this.lines(), this.listing.listing()?.title ?? ''),
  );
  private readonly everybody = computed(() => {
    const tree = this.tree();
    return tree ? everybodyIn(tree) : [];
  });
  private readonly repeated = computed(() => {
    const tree = this.tree();
    return tree ? repeatedIn(tree) : new Set<string>();
  });

  protected readonly generations = signal(this.options.generations);
  protected readonly hasMore = computed(() =>
    this.everybody().some(({ generation }) => generation > this.generations()),
  );

  /** Somebody who is in it twice is marked in both places. */
  protected readonly chosen = signal('');
  protected readonly about = computed(() => {
    const person = this.everybody().find(
      ({ name, line }) => line && name === this.chosen(),
    );
    const line = person?.line;
    if (!line) return undefined;
    const facts = this.lines()
      .columns.slice(3)
      .flatMap((column) => {
        const cell = line[column.name];
        return cell ? [{ column, cell }] : [];
      });
    return { name: person.name, facts, times: this.timesOf(person.name) };
  });

  protected isRepeated(name: string): boolean {
    return this.options.showsRepeats && this.repeated().has(name);
  }

  protected choose(name: string): void {
    this.chosen.update((chosen) => (chosen === name ? '' : name));
  }

  private timesOf(name: string): number {
    return this.everybody().filter((one) => one.name === name).length;
  }
}
