import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Uploads } from '@marketplace/core/media/data-access';
import { MediaImage, PictureUploads } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { RatingInput } from '@marketplace/design-system/rating-input';
import { Textarea } from '@marketplace/design-system/textarea';
import { Review } from '@marketplace/entities/review/model';

export type WrittenReview = Pick<
  Review,
  'rating' | 'title' | 'text' | 'pictures'
>;

/** Less than that helps nobody decide. */
const FEWEST_LETTERS = 10;
const MOST_PICTURES = 6;

/** Stars first, since everybody has an opinion, and then what stands behind them. */
@Component({
  selector: 'listing-review-form',
  imports: [
    Alert,
    Button,
    FormField,
    Input,
    MediaImage,
    PictureUploads,
    RatingInput,
    TextPipe,
    Textarea,
  ],
  templateUrl: './review-form.html',
  styleUrl: './review-form.scss',
  providers: [Uploads],
})
export class ReviewForm {
  /** What they wrote before, to change it. */
  readonly before = input<Review>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly sent = output<WrittenReview>();

  private readonly texts = inject(Texts);
  protected readonly uploads = inject(Uploads);
  protected readonly meanings = computed(() =>
    ['Not good at all', 'Not good', 'All right', 'Good', 'Very good'].map(
      (meaning) => this.texts.text(meaning),
    ),
  );

  protected readonly rating = linkedSignal(() => this.before()?.rating ?? 0);
  protected readonly title = linkedSignal(() => this.before()?.title ?? '');
  protected readonly text = linkedSignal(() => this.before()?.text ?? '');
  /** Those that are there already. New ones are in `uploads`. */
  protected readonly kept = linkedSignal<readonly Picture[]>(
    () => this.before()?.pictures ?? [],
  );
  protected readonly room = computed(() => MOST_PICTURES - this.kept().length);

  protected readonly wasSent = signal(false);
  /** What is still missing, the first thing first. */
  protected readonly missing = computed(() => {
    if (!this.rating()) return 'Give it one to five stars';
    if (!this.title().trim()) return 'Say it in a few words first';
    if (this.text().trim().length < FEWEST_LETTERS) {
      return 'Say in a sentence or two what it is like';
    }
    if (this.uploads.isBusy()) return 'Your photos are still on their way';
    return undefined;
  });

  protected remove(picture: Picture): void {
    this.kept.update((all) => all.filter((one) => one !== picture));
  }

  protected send(event: Event): void {
    event.preventDefault();
    this.wasSent.set(true);
    if (this.missing()) return;
    this.sent.emit({
      rating: this.rating(),
      title: this.title().trim(),
      text: this.text().trim(),
      pictures: [...this.kept(), ...this.uploads.pictures()],
    });
  }
}
