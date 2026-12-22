import { Component, computed, input, linkedSignal } from '@angular/core';

export type AvatarSize = 'small' | 'medium' | 'large' | 'huge';

const TINTS = ['primary', 'success', 'warning', 'danger', 'text-muted'];

/** A person or shop: their picture, or their initials when there is none. */
@Component({
  selector: 'ds-avatar',
  templateUrl: './avatar.html',
  styleUrl: './avatar.scss',
  host: {
    role: 'img',
    '[attr.aria-label]': 'fullName()',
    '[attr.data-size]': 'size()',
    '[class.square]': 'shape() === "square"',
    '[style.--tint]': 'tint()',
  },
})
export class Avatar {
  readonly name = input.required<string>();
  readonly image = input('');
  readonly size = input<AvatarSize>('medium');
  readonly shape = input<'round' | 'square'>('round');
  /** Shows a dot, and is read after the name: "Online". */
  readonly statusLabel = input('');

  /** A new picture gets a new chance. */
  protected readonly failed = linkedSignal({
    source: this.image,
    computation: () => false,
  });
  protected readonly fullName = computed(() =>
    [this.name(), this.statusLabel()].filter(Boolean).join(', '),
  );
  protected readonly initials = computed(() => initialsOf(this.name()));
  /** The same name always gets the same color. */
  protected readonly tint = computed(() => {
    const sum = [...this.name()].reduce(
      (total, letter) => total + (letter.codePointAt(0) ?? 0),
      0,
    );
    return `var(--color-${TINTS[sum % TINTS.length]})`;
  });
}

function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/);
  const picked = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  return picked
    .map((word) => [...word][0] ?? '')
    .join('')
    .toUpperCase();
}
