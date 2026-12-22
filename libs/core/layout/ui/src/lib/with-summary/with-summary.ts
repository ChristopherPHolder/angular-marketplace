import { Component } from '@angular/core';

/**
 * Questions on a page, and what they come to: a price, a plan, a list. The
 * summary stays in view beside them. Where there is no room for two columns it
 * comes right after the questions, and the rest of the page after it.
 *
 * ```html
 * <core-with-summary>
 *   <my-questions />
 *   <my-price slot="summary" />
 *   <my-comparison slot="more" />
 * </core-with-summary>
 * ```
 */
@Component({
  selector: 'core-with-summary',
  template: `<div class="parts">
    <div><ng-content /></div>
    <div class="summary">
      <div class="card"><ng-content select="[slot=summary]" /></div>
    </div>
    <div class="more"><ng-content select="[slot=more]" /></div>
  </div>`,
  styleUrl: './with-summary.scss',
})
export class WithSummary {}
