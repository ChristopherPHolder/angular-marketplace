import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Tree, TreeNode } from '@marketplace/design-system/tree';
import { Category } from '@marketplace/entities/category/model';
import { CategoryMenuGroup } from '../category-menu-group';
import { CategoryMenuOptions } from '../category-menu-options';

const nodeOf = ({ id, name }: Category): TreeNode => ({
  value: id,
  label: name,
});

/** Opens step by step, for many levels at the side of a page. */
@Component({
  selector: 'discovery-category-menu-tree',
  imports: [TextPipe, Tree],
  template: `<ds-tree
    [label]="options().title | text"
    [nodes]="nodes()"
    [selected]="undefined"
    (selectedChange)="opened.emit($event ?? '')"
  />`,
})
export class CategoryMenuTree {
  readonly options = input.required<CategoryMenuOptions>();
  readonly groups = input.required<readonly CategoryMenuGroup[]>();
  readonly opened = output<string>();

  protected readonly nodes = computed((): readonly TreeNode[] =>
    this.groups().map(({ category, children }) => ({
      ...nodeOf(category),
      ...(children.length && { children: children.map(nodeOf) }),
    })),
  );
}
