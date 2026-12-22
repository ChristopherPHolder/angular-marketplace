import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, model } from '@angular/core';
import { visiblePages } from '../visible-pages';

/** Moves between the pages of a long list. */
@Component({
  selector: 'ds-pagination',
  imports: [NgTemplateOutlet],
  templateUrl: './pagination.html',
  styleUrl: './pagination.scss',
})
export class Pagination {
  /** The current page, starting at 1. */
  readonly page = model(1);
  readonly pageCount = input.required<number>();
  /** How many pages to show on each side of the current one. */
  readonly neighbors = input(1);
  /**
   * The address of a page. With it the pages are links, which search engines follow
   * and people open in a new tab. Navigating on `pageChange` stays with you.
   */
  readonly href = input<(page: number) => string>();

  /** Names the navigation, such as "Pages of results". */
  readonly label = input.required<string>();
  readonly previousLabel = input.required<string>();
  readonly nextLabel = input.required<string>();
  /** Names a page, with its number in place of `{page}`: "Page {page}". */
  readonly pageLabel = input.required<string>();

  protected readonly pages = computed(() =>
    visiblePages(this.page(), this.pageCount(), this.neighbors()),
  );

  protected nameOf(page: number): string {
    return this.pageLabel().replace('{page}', String(page));
  }

  protected exists(page: number): boolean {
    return page >= 1 && page <= this.pageCount();
  }

  protected go(page: number, event: MouseEvent): void {
    // Opening a link in a new tab or window is up to the browser.
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    if (this.exists(page)) this.page.set(page);
  }
}
