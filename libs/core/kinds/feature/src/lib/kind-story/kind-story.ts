import { NgComponentOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import {
  KindViews,
  Thing,
  camelName,
  headingOf,
  valueOf,
} from '@marketplace/core/kinds/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Picture } from '@marketplace/core/media/util';
import { StatusWay } from '@marketplace/core/processes/ui';
import { Image } from '@marketplace/design-system/image';

/** How far one is, what there is to read about it, and what is in it. */
@Component({
  selector: 'core-kind-story',
  imports: [Image, NgComponentOutlet, StatusWay, TextPipe],
  template: `@if (way(); as way) {
      <core-status-way
        [status]="one().status ?? ''"
        [statuses]="views().kind.statuses ?? []"
        [way]="way"
      />
    }
    @for (text of texts(); track text.label) {
      <section>
        <h2>{{ text.label | text }}</h2>
        <p>{{ text.said }}</p>
      </section>
    }
    @if (pictures()?.length) {
      <section>
        <h2>{{ 'Pictures' | text }}</h2>
        <ul>
          @for (picture of pictures(); track $index) {
            <li>
              <ds-image ratio="4 / 3" [src]="picture.src" [alt]="picture.alt" />
            </li>
          }
        </ul>
      </section>
    }
    @if (views().inside; as inside) {
      <ng-container *ngComponentOutlet="inside; inputs: inputs()" />
    }`,
  styleUrl: './kind-story.scss',
})
export class KindStory<T extends Thing> {
  readonly views = input.required<KindViews<T>>();
  readonly one = input.required<T>();

  /** With less than three stops there is no way to show. */
  protected readonly way = computed(() => {
    const { way = [] } = this.views().kind;
    return way.length > 2 ? way : undefined;
  });
  protected readonly texts = computed(() => {
    const { kind } = this.views();
    const said = headingOf(this.views()) ? (kind.look.highlighted ?? []) : [];
    return kind.fields
      .filter(
        (field) => field.kind === 'long-text' && !said.includes(field.name),
      )
      .map(({ label, name }) => ({ label, said: valueOf(this.one(), name) }))
      .filter(({ said }) => said);
  });
  /** Where they aren't on top of the page already. */
  protected readonly pictures = computed(() => {
    const { fields, look } = this.views().kind;
    const field = fields.find(({ kind }) => kind === 'pictures');
    return field && field.name !== look.image
      ? (valueOf(this.one(), field.name) as readonly Picture[] | undefined)
      : undefined;
  });
  protected readonly inputs = computed(() => ({
    [camelName(this.views().kind)]: this.one(),
  }));
}
