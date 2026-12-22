import {
  Component,
  ElementRef,
  afterRenderEffect,
  computed,
  contentChildren,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PageSection } from '../page-section/page-section';
import { injectInSight } from './in-sight';

/** With fewer, the row would only take up room. */
const ENOUGH = 3;

/**
 * The sections of a long page, with a row of links to them that stays in view:
 *
 * ```html
 * <core-page-sections>
 *   <core-page-section heading="Dates" name="dates">…</core-page-section>
 *   @if (offer.message) {
 *     <core-page-section heading="Message" name="message">…</core-page-section>
 *   }
 * </core-page-sections>
 * ```
 */
@Component({
  selector: 'core-page-sections',
  imports: [RouterLink, TextPipe],
  templateUrl: './page-sections.html',
  styleUrl: './page-sections.scss',
  host: { '[class.with-row]': 'hasRow()' },
})
export class PageSections {
  protected readonly sections = contentChildren(PageSection, {
    descendants: true,
  });
  protected readonly hasRow = computed(() => this.sections().length >= ENOUGH);

  private readonly row = viewChild<ElementRef<HTMLElement>>('row');
  private readonly inSight = injectInSight(() =>
    this.hasRow()
      ? this.sections().flatMap((section) => section.element() ?? [])
      : [],
  );
  protected readonly current = computed(
    () =>
      this.sections().find((section) => section.element() === this.inSight()) ??
      this.sections()[0],
  );

  constructor() {
    // On a phone, the link of the section in sight may be outside of the row.
    afterRenderEffect(() => {
      const row = this.row()?.nativeElement;
      const index = this.sections().indexOf(this.current());
      const link = row?.querySelectorAll('a')[index];
      if (!row?.scrollTo || !link) return;
      const middle = (row.clientWidth - link.offsetWidth) / 2;
      row.scrollTo({ left: link.offsetLeft - row.offsetLeft - middle });
    });
  }

  /** The router does nothing when the address has this section already. */
  protected show(section: PageSection): void {
    section.element()?.scrollIntoView?.();
  }
}
