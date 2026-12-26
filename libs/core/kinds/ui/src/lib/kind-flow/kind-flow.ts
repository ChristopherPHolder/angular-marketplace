import { Component, computed, input, linkedSignal } from '@angular/core';
import { Kind, Thing } from '@marketplace/core/kinds/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** Every status one can have, where it is now and what may come next. */
@Component({
  selector: 'core-kind-flow',
  imports: [TextPipe],
  templateUrl: './kind-flow.html',
  styleUrl: './kind-flow.scss',
})
export class KindFlow<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly one = input.required<T>();

  protected readonly looking = linkedSignal(() => this.one().status);
  protected readonly steps = computed(() => {
    const next = this.nextOf(this.one().status);
    return (this.kind().statuses ?? []).map((status) => ({
      ...status,
      isCurrent: status.value === this.one().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = this.nextOf(this.looking());
    return (this.kind().statuses ?? []).filter(({ value }) =>
      next.includes(value),
    );
  });

  private nextOf(status: string | undefined): readonly string[] {
    return this.kind().nextOf({ ...this.one(), status });
  }
}
