import { Component, ElementRef, inject, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

/** A part of a page with a heading of its own. Goes in `core-page-sections`. */
@Component({
  selector: 'core-page-section',
  imports: [TextPipe],
  template: `<!-- A link to it moves the focus here, so the next Tab goes on inside. -->
    <section
      tabindex="-1"
      [id]="name()"
      [attr.aria-labelledby]="name() + '-heading'"
    >
      <h2 [id]="name() + '-heading'">{{ heading() | text }}</h2>
      <ng-content />
    </section>`,
  styles: `
    :host {
      display: block;
    }
    section {
      outline: 0;
      scroll-margin-block-start: calc(
        var(--frame-top, 0px) + var(--sections-row, 0px) + var(--space) * 4
      );
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
})
export class PageSection {
  /** In English. It goes through the market's texts. */
  readonly heading = input.required<string>();
  /** In the address behind `#`, such as `dates`. */
  readonly name = input.required<string>();

  private readonly host: HTMLElement = inject(ElementRef).nativeElement;

  /** @internal The part that is watched and scrolled to. */
  element(): HTMLElement | null {
    return this.host.querySelector('section');
  }
}
