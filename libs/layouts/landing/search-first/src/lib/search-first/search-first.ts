import { NgTemplateOutlet } from '@angular/common';
import { Component, ElementRef, input, viewChild } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SEARCH_FIRST_OPTIONS } from '../search-first-options';

/**
 * One question in the middle of an empty page, and / goes back to it from
 * anywhere. On a phone the search never leaves the screen.
 */
@Component({
  selector: 'layout-landing-search-first',
  imports: [NgTemplateOutlet, Only, TextPipe],
  templateUrl: './search-first.html',
  styleUrl: './search-first.scss',
  host: {
    '(document:keydown./)': 'search($event)',
    '[attr.data-search-at]': 'options().searchAt',
  },
})
export class SearchFirst {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(SEARCH_FIRST_OPTIONS.standard, {
    transform: SEARCH_FIRST_OPTIONS.read,
  });

  private readonly hero = viewChild<ElementRef<HTMLElement>>('question');

  protected search(event: Event): void {
    if (!this.options().shortcut) return;
    if (
      event.target instanceof Element &&
      event.target.closest('input, textarea, select, [contenteditable]')
    )
      return;
    const field = this.hero()?.nativeElement.querySelector('input');
    if (!field) return;
    event.preventDefault();
    field.focus();
  }
}
