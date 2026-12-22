import { Component, input } from '@angular/core';

export type PaperSize = 'a4' | 'a5' | 'a6' | 'label' | 'card' | 'tag' | 'roll';

/**
 * A sheet of paper: on the screen in its real proportions, on a printer in its
 * real size. Paper is white in every theme.
 */
@Component({
  selector: 'core-document-page',
  template: '<ng-content />',
  styleUrl: './document-page.scss',
  host: { role: 'article', '[class]': 'paper()' },
})
export class DocumentPage {
  readonly paper = input<PaperSize>('a4');
}
