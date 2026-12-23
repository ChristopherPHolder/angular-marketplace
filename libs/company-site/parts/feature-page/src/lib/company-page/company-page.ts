import { Component, computed, inject, input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CompanyTexts } from '@marketplace/company-site/parts/ui';
import { PageLayout } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';

/**
 * A page about the company that is nothing but its widgets. Its route says how
 * they are arranged until a market arranges them, and what search engines read:
 *
 * ```ts
 * {
 *   path: '',
 *   title: 'Who we are',
 *   data: { description: 'What {company} believes in.' },
 *   resolve: { page: pageLayout('company-site/about/about-us', ABOUT_US) },
 *   loadComponent: …
 * }
 * ```
 *
 * A page about one thing has its `:id` in the address and says what it is:
 * `data: { about: 'jobId' }`. The widget that loads it describes the page.
 */
@Component({
  selector: 'company-site-page',
  imports: [PageLayout],
  template: `<core-page-layout [page]="page()" [context]="context()" />`,
})
export class CompanyPage {
  readonly page = input.required<string>();
  readonly description = input('');
  readonly about = input<string>();
  readonly id = input<string>();

  protected readonly context = computed(() => {
    const about = this.about();
    const id = this.id();
    return about && id ? { [about]: id } : {};
  });

  constructor() {
    const { title = '', data } = inject(ActivatedRoute).snapshot;
    if (data['about']) return;
    const texts = inject(CompanyTexts);
    describePage(() => ({
      title,
      description: texts.text(this.description()),
    }));
  }
}
