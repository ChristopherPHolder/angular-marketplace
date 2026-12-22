import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  ElementRef,
  TemplateRef,
  computed,
  contentChild,
  input,
  linkedSignal,
  model,
  viewChildren,
} from '@angular/core';

export interface TreeNode {
  readonly value: string;
  readonly label: string;
  readonly children?: readonly TreeNode[];
}

interface Row {
  readonly node: TreeNode;
  readonly level: number;
  readonly position: number;
  readonly siblings: number;
  readonly parent?: TreeNode;
  /** Undefined for a node with nothing below it. */
  readonly expanded?: boolean;
}

/**
 * Things inside things, such as categories. An `<ng-template let-node>` in it draws
 * each node; without one it is its label.
 */
@Component({
  selector: 'ds-tree',
  imports: [NgTemplateOutlet],
  templateUrl: './tree.html',
  styleUrl: './tree.scss',
  host: { role: 'tree', '[attr.aria-label]': 'label()' },
})
export class Tree {
  readonly label = input.required<string>();
  readonly nodes = input.required<readonly TreeNode[]>();
  /** The value of the node someone picked. */
  readonly selected = model<string>();
  /** The values of the nodes that show what is below them. */
  readonly expanded = model<readonly string[]>([]);

  protected readonly template = contentChild(TemplateRef);
  private readonly elements = viewChildren<ElementRef<HTMLElement>>('row');

  /** Only what can be seen, from top to bottom. */
  protected readonly rows = computed(() => this.rowsOf(this.nodes(), 1));

  /** The one node the tab key stops at. */
  protected readonly tabStop = linkedSignal<readonly Row[], string | undefined>(
    {
      source: this.rows,
      computation: (rows, before) =>
        [before?.value, this.selected()].find((value) =>
          rows.some(({ node }) => node.value === value),
        ) ?? rows.at(0)?.node.value,
    },
  );

  protected pick(row: Row): void {
    this.selected.set(row.node.value);
    this.tabStop.set(row.node.value);
  }

  protected toggle(row: Row): void {
    const { value } = row.node;
    this.expanded.update((expanded) =>
      row.expanded
        ? expanded.filter((other) => other !== value)
        : [...expanded, value],
    );
  }

  protected onKey(event: KeyboardEvent, row: Row): void {
    const rows = this.rows();
    const index = rows.indexOf(row);
    const actions: Record<string, () => void> = {
      ArrowDown: () => this.focus(rows[index + 1]?.node),
      ArrowUp: () => this.focus(rows[index - 1]?.node),
      Home: () => this.focus(rows[0].node),
      End: () => this.focus(rows[rows.length - 1].node),
      Enter: () => this.pick(row),
      ' ': () => this.pick(row),
      ArrowRight: () => {
        if (row.expanded) this.focus(row.node.children?.[0]);
        else if (row.expanded === false) this.toggle(row);
      },
      ArrowLeft: () => {
        if (row.expanded) this.toggle(row);
        else this.focus(row.parent);
      },
    };
    const action = actions[event.key] ?? this.search(event, index);
    if (!action) return;
    event.preventDefault();
    action();
  }

  /** A letter goes to the next node that starts with it. */
  private search(event: KeyboardEvent, index: number) {
    if (event.key.length > 1 || event.ctrlKey || event.metaKey || event.altKey)
      return undefined;
    const letter = event.key.toLowerCase();
    const rows = this.rows();
    const found = [...rows.slice(index + 1), ...rows.slice(0, index)].find(
      ({ node }) => node.label.toLowerCase().startsWith(letter),
    );
    return found && (() => this.focus(found.node));
  }

  private focus(node: TreeNode | undefined): void {
    if (!node) return;
    this.tabStop.set(node.value);
    const index = this.rows().findIndex((row) => row.node === node);
    this.elements()[index]?.nativeElement.focus();
  }

  private rowsOf(
    nodes: readonly TreeNode[],
    level: number,
    parent?: TreeNode,
  ): readonly Row[] {
    return nodes.flatMap((node, index) => {
      const row = { node, level, position: index + 1, siblings: nodes.length };
      if (!node.children?.length) return [{ ...row, parent }];
      const expanded = this.expanded().includes(node.value);
      return [
        { ...row, parent, expanded },
        ...(expanded ? this.rowsOf(node.children, level + 1, node) : []),
      ];
    });
  }
}
