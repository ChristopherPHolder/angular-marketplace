import { Component, input } from '@angular/core';

/** One star, filled as far as asked. It is as large as the text around it. */
@Component({
  selector: 'ds-rating-star',
  template: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path [attr.d]="outline" />
    </svg>
    <span class="filled" [style.inline-size.%]="fill() * 100">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path [attr.d]="outline" />
      </svg>
    </span>
  `,
  styleUrl: './rating-star.scss',
})
export class RatingStar {
  /** From 0, empty, to 1, full. */
  readonly fill = input(1);

  protected readonly outline =
    'M12 2.6c.4 0 .7.2.9.5l2.5 5.2 5.7.8c.8.1 1.1 1.1.5 1.7l-4.1 4 1 5.7c.1.8-.7 1.4-1.4 1L12 18.8l-5.1 2.7c-.7.4-1.5-.2-1.4-1l1-5.7-4.1-4c-.6-.6-.3-1.6.5-1.7l5.7-.8 2.5-5.2c.2-.3.5-.5.9-.5Z';
}
