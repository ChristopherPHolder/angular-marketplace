import { Component, inject } from '@angular/core';
import { UnsavedWork } from '@marketplace/core/editor/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';

/** Asks whether changes may get lost. Every editor has one of these. */
@Component({
  selector: 'core-leave-question',
  imports: [Button, Dialog, TextPipe],
  template: `
    <ds-dialog
      size="small"
      [open]="work.isAsking()"
      [heading]="'Leave without saving?' | text"
      [closeLabel]="'Close' | text"
      (openChange)="work.decide(false)"
    >
      <p>{{ 'What you changed here gets lost.' | text }}</p>
      <ng-container slot="actions">
        <button
          type="button"
          dsButton
          variant="secondary"
          (click)="work.decide(true)"
        >
          {{ 'Leave' | text }}
        </button>
        <button type="button" dsButton (click)="work.decide(false)">
          {{ 'Keep working' | text }}
        </button>
      </ng-container>
    </ds-dialog>
  `,
})
export class LeaveQuestion {
  protected readonly work = inject(UnsavedWork);
}
