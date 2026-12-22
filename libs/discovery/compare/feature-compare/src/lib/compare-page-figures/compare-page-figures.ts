import { Component, input, model, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Switch } from '@marketplace/design-system/switch';

/** How many there are, and whether to hide what is the same. */
@Component({
  selector: 'discovery-compare-page-figures',
  imports: [Button, Switch, TextPipe],
  template: `<p role="status">
      {{ '{count} side by side' | text: { count: count() } }}
    </p>
    <ds-switch
      [(checked)]="onlyDifferences"
      [label]="'Only what differs' | text"
    />
    <button
      type="button"
      dsButton
      variant="ghost"
      size="small"
      (click)="cleared.emit()"
    >
      {{ 'Start again' | text }}
    </button>`,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 5);
      margin-block-end: calc(var(--space) * 4);
    }
    p {
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class ComparePageFigures {
  readonly count = input.required<number>();
  readonly onlyDifferences = model(false);
  readonly cleared = output<void>();
}
