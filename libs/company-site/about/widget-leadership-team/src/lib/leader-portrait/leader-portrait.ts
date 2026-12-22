import { Component, computed, input } from '@angular/core';
import { Leader } from '../leadership-team-options';

/** Somebody's picture, or their initials in large until there is one. */
@Component({
  selector: 'company-site-leader-portrait',
  template: `@if (leader().picture; as picture) {
      <img [src]="picture" alt="" width="640" height="800" loading="lazy" />
    } @else {
      <span aria-hidden="true">{{ initials() }}</span>
    }`,
  styles: `
    :host {
      display: grid;
      place-items: end start;
      aspect-ratio: 4 / 5;
      overflow: hidden;
      border-radius: calc(var(--radius) * 1.5);
      background: color-mix(
        in srgb,
        var(--color-primary) 16%,
        var(--color-surface)
      );
      container-type: inline-size;
    }
    img {
      inline-size: 100%;
      block-size: 100%;
      object-fit: cover;
    }
    span {
      margin: 0 0 -0.14em -0.05em;
      color: var(--color-primary);
      font: 800 62cqi / 0.9 var(--font-heading);
      letter-spacing: -0.07em;
      white-space: nowrap;
    }
  `,
})
export class LeaderPortrait {
  readonly leader = input.required<Leader>();

  protected readonly initials = computed(() => {
    const names = this.leader().name.split(/\s+/);
    return [names[0], names.at(-1)]
      .filter((name, index) => name && (index === 0 || names.length > 1))
      .map((name) => name?.[0])
      .join('');
  });
}
