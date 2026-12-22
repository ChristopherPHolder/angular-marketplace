import { Component, computed, input, output } from '@angular/core';
import { BlockKind } from '@marketplace/core/editor/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Dropdown } from '@marketplace/design-system/dropdown';
import { Icon } from '@marketplace/design-system/icon';
import { MenuGroup, MenuItem } from '@marketplace/design-system/menu';
import { infoOf } from './block-kinds';

/** What can be done with one block as a whole. */
@Component({
  selector: 'core-block-tools',
  imports: [Dropdown, Icon, MenuGroup, MenuItem, TextPipe],
  template: `
    <span class="name">
      <ds-icon [name]="info().icon" [size]="16" />
      {{ info().name | text }}
    </span>
    @if (!disabled()) {
      <ds-dropdown align="end" [label]="'More' | text">
        @if (likewise().length) {
          <ds-menu-group [label]="'Turn into' | text">
            @for (kind of others(); track kind.kind) {
              <button
                dsMenuItem
                [icon]="kind.icon"
                (click)="turned.emit(kind.kind)"
              >
                {{ kind.name | text }}
              </button>
            }
          </ds-menu-group>
        }
        <button
          dsMenuItem
          icon="arrow-up"
          [disabled]="isFirst()"
          (click)="moved.emit(-1)"
        >
          {{ 'Move up' | text }}
        </button>
        <button
          dsMenuItem
          icon="arrow-down"
          [disabled]="isLast()"
          (click)="moved.emit(1)"
        >
          {{ 'Move down' | text }}
        </button>
        <button dsMenuItem icon="copy" (click)="copied.emit()">
          {{ 'Duplicate' | text }}
        </button>
        <button
          dsMenuItem
          icon="trash"
          [danger]="true"
          (click)="removed.emit()"
        >
          {{ 'Remove' | text }}
        </button>
      </ds-dropdown>
    }
  `,
  styles: `
    :host {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .name {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--space, 4px) * 2);
      color: var(--color-text-muted);
      font-size: 0.8125rem;
    }
  `,
})
export class BlockTools {
  readonly kind = input.required<BlockKind>();
  /** What it can turn into without losing anything. */
  readonly likewise = input.required<readonly BlockKind[]>();
  readonly isFirst = input(false);
  readonly isLast = input(false);
  readonly disabled = input(false);

  /** Up is -1, down is 1. */
  readonly moved = output<number>();
  readonly turned = output<BlockKind>();
  readonly copied = output<void>();
  readonly removed = output<void>();

  protected readonly info = computed(() => infoOf(this.kind()));
  protected readonly others = computed(() => this.likewise().map(infoOf));
}
