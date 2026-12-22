import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  computed,
  ElementRef,
  input,
  viewChild,
} from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { Reveal } from '@marketplace/core/motion/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readSearchFirstOptions } from '../search-first-options';

/** One question in the middle of an empty page. Pressing / goes back to it from anywhere. */
@Component({
  selector: 'layout-landing-search-first-desktop',
  imports: [NgTemplateOutlet, Reveal, TextPipe],
  templateUrl: './search-first-desktop.html',
  styleUrl: './search-first-desktop.scss',
  host: { '(document:keydown./)': 'search($event)' },
})
export class SearchFirstDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readSearchFirstOptions(this.options()),
  );
  private readonly hero = viewChild<ElementRef<HTMLElement>>('hero');

  protected search(event: Event): void {
    if (!this.settings().shortcut) return;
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
