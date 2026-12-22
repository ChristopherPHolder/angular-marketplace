import {
  booleanAttribute,
  Component,
  ElementRef,
  input,
  model,
  viewChild,
} from '@angular/core';

/** One section. Works by itself too, outside an accordion. */
@Component({
  selector: 'ds-accordion-item',
  templateUrl: './accordion-item.html',
  styleUrl: './accordion-item.scss',
})
export class AccordionItem {
  readonly heading = input.required<string>();
  /** A second, quieter line under the heading. */
  readonly hint = input('');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly open = model(false);

  private readonly details =
    viewChild.required<ElementRef<HTMLDetailsElement>>('details');

  /** The browser also opens it by itself, when someone searches in the page. */
  protected followBrowser(): void {
    this.open.set(this.details().nativeElement.open);
  }

  protected block(event: Event): void {
    if (this.disabled()) event.preventDefault();
  }
}
