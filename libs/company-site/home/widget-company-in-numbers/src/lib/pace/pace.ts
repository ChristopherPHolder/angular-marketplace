import {
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { CompanyTextPipe } from '@marketplace/company-site/parts/ui';

const HOUR = 3_600_000;

/**
 * What happened on average since somebody opened the page. An estimate, so it
 * only speaks once there is at least one, and the text says "about".
 */
@Component({
  selector: 'company-site-pace',
  imports: [CompanyTextPipe],
  template: `@if (count()) {
    <p>{{ text() | companyText: { count: count() } }}</p>
  }`,
  styles: `
    :host {
      display: block;
      min-block-size: 1.5em;
    }
    p {
      margin: 0;
    }
  `,
})
export class Pace {
  readonly perHour = input.required<number>();
  readonly text = input.required<string>();

  private readonly passed = signal(0);
  protected readonly count = computed(() =>
    Math.floor((this.passed() * this.perHour()) / HOUR),
  );

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const opened = Date.now();
      const timer = setInterval(
        () => this.passed.set(Date.now() - opened),
        1000,
      );
      destroyRef.onDestroy(() => clearInterval(timer));
    });
  }
}
