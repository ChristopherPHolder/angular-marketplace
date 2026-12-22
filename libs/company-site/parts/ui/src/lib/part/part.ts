import { Component, inject, input } from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { CompanyTextPipe } from '../company-text-pipe';

/**
 * One part of a page about the company: a large heading, a sentence or two, and
 * the content below. Beside the heading there is room for one link or a choice,
 * in the slot `beside`.
 */
@Component({
  selector: 'company-site-part',
  imports: [CompanyTextPipe],
  template: `<section [attr.aria-labelledby]="heading() ? headingId : null">
    <header>
      @if (heading()) {
        <h2 [id]="headingId">{{ heading() | companyText }}</h2>
      }
      @if (text()) {
        <p>{{ text() | companyText }}</p>
      }
      <ng-content select="[beside]" />
    </header>
    <ng-content />
  </section>`,
  styleUrl: './part.scss',
})
export class Part {
  readonly heading = input('');
  readonly text = input('');

  protected readonly headingId = inject(UniqueIds).next('company-part');
}
