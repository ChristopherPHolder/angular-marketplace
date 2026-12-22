import { Component, inject, input } from '@angular/core';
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
 */
@Component({
  selector: 'company-site-page',
  imports: [PageLayout],
  template: `<core-page-layout [page]="page()" />`,
})
export class CompanyPage {
  readonly page = input.required<string>();
  readonly description = input('');

  constructor() {
    const { title = '' } = inject(ActivatedRoute).snapshot;
    const texts = inject(CompanyTexts);
    describePage(() => ({
      title,
      description: texts.text(this.description()),
    }));
  }
}
