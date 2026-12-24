import {
  DOCUMENT,
  Directive,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import { buildQuery } from '@marketplace/toolkit/urls';
import { ShareTarget, Shared, SharingChoice, sharing } from '../sharing';

/**
 * For the button that shares something. It opens the device's own menu or copies
 * the link. When the market wants its own menu, or the browser can do neither,
 * `isMenuOpen()` says so:
 *
 * ```html
 * <button
 *   [interactionSharing]="{ title: listing.title, url: listing.url }"
 *   #sharing="interactionSharing"
 *   (shared)="thank($event)"
 * >
 *   Share
 * </button>
 * @if (sharing.isMenuOpen()) {
 *   <button type="button" (click)="sharing.copy()">Copy link</button>
 *   @for (target of sharing.targets(); track target.name) {
 *     <a [href]="target.url" target="_blank" (click)="sharing.close()">{{ target.name }}</a>
 *   }
 * }
 * ```
 */
@Directive({
  selector: 'button[interactionSharing]',
  exportAs: 'interactionSharing',
  host: {
    '[attr.aria-expanded]': 'isMenuOpen() || null',
    '(click)': 'share()',
    '(keydown.escape)': 'close()',
  },
})
export class Sharing {
  private readonly interactions = inject(Interactions);
  private readonly browser = inject(DOCUMENT).defaultView?.navigator;

  readonly interactionSharing = input.required<Shared>();
  /** Overrules what the market chose, for this button only. */
  readonly choice = input<SharingChoice>();

  /** Worth a word of confirmation, above all when the link was copied. */
  readonly shared = output<'shared' | 'copied'>();

  private readonly menu = signal(false);
  readonly isMenuOpen = this.menu.asReadonly();
  /**
   * Plain links for a menu of our own. Nothing is loaded from these companies,
   * so they learn about somebody only when that person picks them.
   */
  readonly targets = computed(() => shareTargets(this.interactionSharing()));

  close(): void {
    this.menu.set(false);
  }

  async copy(): Promise<void> {
    try {
      await this.browser?.clipboard.writeText(this.interactionSharing().url);
      this.close();
      this.shared.emit('copied');
    } catch {
      // Refused without https, or when the page isn't in front.
      this.menu.set(true);
    }
  }

  protected async share(): Promise<void> {
    if (this.menu()) return this.close();
    const choice = this.choice() ?? this.interactions.choice(sharing);
    if (choice === 'copy-link') return this.copy();
    const { title, text, url } = this.interactionSharing();
    const canShare = this.browser?.canShare?.({ title, text, url });
    // Many desktop browsers have no such menu.
    if (choice === 'own-menu' || !canShare) return this.menu.set(true);
    try {
      await this.browser?.share({ title, text, url });
      this.shared.emit('shared');
    } catch (error) {
      const changedTheirMind = (error as Error).name === 'AbortError';
      if (!changedTheirMind) this.menu.set(true);
    }
  }
}

/** For links that stand on the page by themselves, without a menu. */
export function shareTargets({
  title,
  text = title,
  url,
}: Shared): ShareTarget[] {
  const message = `${text} ${url}`;
  // Mail and text messages take %20 for a space, not the + of web addresses.
  const spaces = (query: string) => query.replace(/\+/g, '%20');
  return [
    {
      name: 'email',
      url: `mailto:?${spaces(buildQuery({ subject: title, body: message }))}`,
    },
    { name: 'sms', url: `sms:?&${spaces(buildQuery({ body: message }))}` },
    {
      name: 'whatsapp',
      url: `https://wa.me/?${buildQuery({ text: message })}`,
    },
    {
      name: 'telegram',
      url: `https://t.me/share/url?${buildQuery({ url, text })}`,
    },
    {
      name: 'facebook',
      url: `https://www.facebook.com/sharer/sharer.php?${buildQuery({ u: url })}`,
    },
    {
      name: 'x',
      url: `https://x.com/intent/post?${buildQuery({ url, text })}`,
    },
  ];
}
