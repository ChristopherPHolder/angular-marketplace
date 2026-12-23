import { Component, computed } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Icon } from '@marketplace/design-system/icon';
import { Progress } from '@marketplace/design-system/progress';
import {
  UnusedPermissionsOptions,
  readUnusedPermissionsOptions,
} from '../unused-permissions-options';

/** Which permissions somebody actually uses. */
@Component({
  selector: 'identity-unused-permissions-widget',
  imports: [Icon, Progress, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <div class="count">
      <ds-progress
        [label]="options.title | text"
        [value]="done()"
        [max]="options.rows.length"
      />
      <span>{{
        '{done} of {total}' | text: { done: done(), total: options.rows.length }
      }}</span>
    </div>
    <ul>
      @for (thing of options.rows; track thing.name) {
        <li [class.there]="thing.there">
          <ds-icon
            [name]="thing.there ? 'check' : 'close'"
            [label]="(thing.there ? 'Used' : 'Unused') | text"
          />
          {{ thing.name | text }}
        </li>
      }
    </ul>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    .count {
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: center;
      gap: calc(var(--space) * 3);
      max-inline-size: 26rem;
      margin-block-end: calc(var(--space) * 3);
    }
    ul {
      margin: 0;
      padding: 0;
      columns: 16rem;
      column-gap: calc(var(--space) * 8);
      list-style: none;
    }
    li {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0 calc(var(--space) * 2);
      break-inside: avoid;
      padding-block: calc(var(--space) * 1.5);
    }
    ds-icon {
      flex: none;
      color: var(--color-text-muted);
    }
    .there ds-icon {
      color: var(--color-success);
    }
  `,
})
export class UnusedPermissionsWidget {
  private readonly widget = injectWidget<UnusedPermissionsOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readUnusedPermissionsOptions(
    this.widget.options,
  );
  protected readonly done = computed(
    () => this.options.rows.filter(({ there }) => there).length,
  );
}
