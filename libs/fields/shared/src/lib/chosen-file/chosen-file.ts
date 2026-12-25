import { Component, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';

/** The file somebody chose, between its tags, and a way to take it out again. */
@Component({
  selector: 'field-chosen-file',
  imports: [Button, TextPipe],
  template: `
    <ng-content />
    <button dsButton type="button" variant="ghost" (click)="removed.emit()">
      {{ 'Remove' | text }}
    </button>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: calc(var(--space) * 2);
      overflow-wrap: anywhere;
    }
  `,
})
export class ChosenFile {
  readonly removed = output();
}
