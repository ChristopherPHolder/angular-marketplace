import { Service, inject, signal } from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { Picture } from '@marketplace/core/media/util';

/** What somebody needs a picture for. */
export interface MediaWish {
  /** Several at once, such as for a gallery. */
  readonly many?: boolean;
  /** To look for right away. */
  readonly search?: string;
}

/**
 * Asks the media library for pictures, wherever somebody writes something:
 *
 * ```ts
 * const [picture] = await this.media.ask();
 * ```
 *
 * The library belongs to an area that not every market has. Offer it only
 * while `isThere`.
 */
@Service()
export class MediaChoice {
  private readonly actions = inject(Actions);
  private readonly current = signal<MediaWish>({});
  private chosen: readonly Picture[] = [];

  /** What is being asked for, for whoever shows the library. */
  readonly wish = this.current.asReadonly();

  isThere(): boolean {
    return this.actions.isAvailable('media.pick');
  }

  /** Empty when somebody closes the library again. */
  async ask(wish: MediaWish = {}): Promise<readonly Picture[]> {
    this.current.set(wish);
    this.chosen = [];
    await this.actions.run({ name: 'media.pick' });
    return this.chosen;
  }

  answer(pictures: readonly Picture[]): void {
    this.chosen = this.current().many ? pictures : pictures.slice(0, 1);
  }
}
