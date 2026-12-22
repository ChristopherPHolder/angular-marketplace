import { Component, computed, input } from '@angular/core';

/** Avatars that overlap, with a number for those that aren't shown. */
@Component({
  selector: 'ds-avatar-group',
  template: `
    <ng-content />
    @if (hidden()) {
      <span class="more">+{{ hidden() }}</span>
    }
  `,
  styleUrl: './avatar-group.scss',
  host: { role: 'group', '[attr.aria-label]': 'label()' },
})
export class AvatarGroup {
  readonly label = input.required<string>();
  /** How many more there are than the avatars inside. */
  readonly more = input(0);

  protected readonly hidden = computed(() =>
    this.more() > 99 ? 99 : Math.max(0, this.more()),
  );
}
