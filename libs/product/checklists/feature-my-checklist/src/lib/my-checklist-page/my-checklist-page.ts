import {
  Component,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { DocumentPrinter } from '@marketplace/core/documents/data-access';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Switch } from '@marketplace/design-system/switch';
import {
  Checklist,
  MyChecklists,
} from '@marketplace/product/checklists/data-access';
import { ChecklistCard } from '../checklist-card/checklist-card';

/** Everything somebody prepares, for all the things they think about buying. */
@Component({
  selector: 'product-my-checklist-page',
  imports: [
    Button,
    ChecklistCard,
    EmptyState,
    MarketLink,
    PageLayout,
    Slot,
    Switch,
    TextPipe,
  ],
  templateUrl: './my-checklist-page.html',
  styleUrl: './my-checklist-page.scss',
})
export class MyChecklistPage {
  private readonly texts = inject(Texts);
  private readonly printer = inject(DocumentPrinter);
  private readonly paper = viewChild<ElementRef<HTMLElement>>('paper');
  protected readonly checklists = inject(MyChecklists);

  protected readonly hidesDone = signal(false);
  /** Can be taken back until the next one goes. */
  protected readonly dropped = signal<Checklist | undefined>(undefined);
  protected readonly left = computed(
    () =>
      this.checklists
        .all()
        .flatMap(({ tasks }) => tasks)
        .filter(({ isDone }) => !isDone).length,
  );

  constructor() {
    describePage(() => ({ title: this.texts.text('My checklists') }));
  }

  protected drop(checklist: Checklist): void {
    this.checklists.drop(checklist.listingId);
    this.dropped.set(checklist);
  }

  protected takeBack(checklist: Checklist): void {
    this.checklists.keep(checklist);
    this.dropped.set(undefined);
  }

  protected print(): void {
    const paper = this.paper()?.nativeElement;
    if (paper) this.printer.print(paper, this.texts.text('My checklists'));
  }
}
