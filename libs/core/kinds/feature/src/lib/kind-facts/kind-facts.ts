import { Component, booleanAttribute, computed, input } from '@angular/core';
import { KindCell } from '@marketplace/core/kinds/ui';
import {
  KindViews,
  Thing,
  headingOf,
  listedFacts,
} from '@marketplace/core/kinds/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** What helps to decide, or everything on record for those who work with it. */
@Component({
  selector: 'core-kind-facts',
  imports: [KindCell, TextPipe],
  template: `@if (facts().length) {
    <h2>{{ 'At a glance' | text }}</h2>
    <dl>
      @for (field of facts(); track field.name) {
        <div>
          <dt>{{ field.label | text }}</dt>
          <dd>
            <core-kind-cell
              [kind]="views().kind"
              [one]="one()"
              [field]="field"
            />
          </dd>
        </div>
      }
    </dl>
  }`,
  styleUrl: './kind-facts.scss',
})
export class KindFacts<T extends Thing> {
  readonly views = input.required<KindViews<T>>();
  readonly one = input.required<T>();
  readonly isStaff = input(false, { transform: booleanAttribute });
  readonly isMine = input(false, { transform: booleanAttribute });
  readonly hasDates = input(false, { transform: booleanAttribute });

  protected readonly facts = computed(() =>
    listedFacts(this.views().kind, this.one(), {
      isStaff: this.isStaff(),
      isMine: this.isMine(),
      hasDates: this.hasDates(),
      hasHighlight: Boolean(headingOf(this.views())),
    }),
  );
}
