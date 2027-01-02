import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { CopyButton } from '@marketplace/design-system/copy-button';

/** Something to take along as it is: an address, a command or a sentence. */
@Component({
  selector: 'core-copy-line',
  imports: [CopyButton, TextPipe],
  template: `
    <ng-content>
      <code>{{ text() }}</code>
    </ng-content>
    <ds-copy-button
      [text]="text()"
      [label]="label() | text"
      [copiedLabel]="'Copied' | text"
      [failedLabel]="'Copy it by hand' | text"
    />
  `,
  styleUrl: './copy-line.scss',
})
export class CopyLine {
  readonly text = input.required<string>();
  readonly label = input.required<string>();
}
