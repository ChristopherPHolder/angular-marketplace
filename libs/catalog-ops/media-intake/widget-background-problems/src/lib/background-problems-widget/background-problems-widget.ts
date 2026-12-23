import { Component, computed, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Progress } from '@marketplace/design-system/progress';
import {
  BackgroundProblemsOptions,
  readBackgroundProblemsOptions,
} from '../background-problems-options';

/** What a picture has to be like. */
@Component({
  selector: 'catalog-ops-background-problems-widget',
  imports: [Checkbox, Progress, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <div class="count">
      <ds-progress
        [label]="options.title | text"
        [value]="done()"
        [max]="things().length"
      />
      <span>{{
        '{done} of {total}' | text: { done: done(), total: things().length }
      }}</span>
    </div>
    <ul>
      @for (thing of things(); track thing.name) {
        <li [class.there]="thing.there">
          <ds-checkbox
            [checked]="thing.there"
            (checkedChange)="toggle(thing.name)"
            >{{ thing.name | text }}</ds-checkbox
          ><small>{{ thing.text | text }}</small>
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
    small {
      flex-basis: 100%;
      padding-inline-start: calc(var(--space) * 6);
      color: var(--color-text-muted);
    }
  `,
})
export class BackgroundProblemsWidget {
  private readonly widget = injectWidget<BackgroundProblemsOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readBackgroundProblemsOptions(
    this.widget.options,
  );
  private readonly ticked = signal<ReadonlySet<string>>(new Set());
  protected readonly things = computed(() =>
    this.options.rows.map((row) => ({
      ...row,
      there: this.ticked().has(row.name),
    })),
  );

  protected toggle(name: string): void {
    this.ticked.update((ticked) => {
      const next = new Set(ticked);
      if (!next.delete(name)) next.add(name);
      return next;
    });
  }
  protected readonly done = computed(
    () => this.things().filter(({ there }) => there).length,
  );
}
