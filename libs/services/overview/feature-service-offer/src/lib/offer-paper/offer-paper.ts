import {
  Component,
  ElementRef,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { DocumentPrinter } from '@marketplace/core/documents/data-access';
import { Contract } from '@marketplace/core/documents/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import { ScrollArea } from '@marketplace/design-system/scroll-area';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { Quote } from '@marketplace/entities/quote/model';
import { offerDocument } from './offer-document';

/** The same offer as a page to print or keep. It loads when somebody wants it. */
@Component({
  selector: 'services-offer-paper',
  imports: [Button, Contract, ScrollArea, Skeleton, TextPipe],
  template: `
    @if (isOpen()) {
      <button type="button" dsButton variant="secondary" (click)="print()">
        {{ 'Print or save it' | text }}
      </button>
      @defer {
        <ds-scroll-area [label]="'On paper' | text">
          <div #paper><core-contract [document]="document()" /></div>
        </ds-scroll-area>
      } @placeholder {
        <ds-skeleton shape="block" height="40rem" />
      }
    } @else {
      <button
        type="button"
        dsButton
        variant="secondary"
        (click)="isOpen.set(true)"
      >
        {{ 'Show it on paper' | text }}
      </button>
    }
  `,
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 4);
    }

    ds-scroll-area,
    ds-skeleton {
      inline-size: 100%;
    }
  `,
})
export class OfferPaper {
  private readonly printer = inject(DocumentPrinter);
  private readonly texts = inject(Texts);
  private readonly paper = viewChild<ElementRef<HTMLElement>>('paper');

  readonly offer = input.required<Quote>();

  protected readonly isOpen = signal(false);
  protected readonly document = computed(() =>
    offerDocument(this.offer(), this.texts),
  );

  protected print(): void {
    const paper = this.paper()?.nativeElement;
    if (paper) this.printer.print(paper, this.document().number);
  }
}
