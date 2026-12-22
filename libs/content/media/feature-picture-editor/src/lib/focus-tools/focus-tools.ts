import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { PictureArtwork } from '@marketplace/content/media/ui';
import { focusAfterCrop, frameAround } from '@marketplace/content/media/util';
import { PictureEditing } from '../picture-editing';

/** Shapes that pages cut pictures to, with where people meet them. */
const PLACES = [
  { label: 'On a card', ratio: 4 / 3 },
  { label: 'In a round frame', ratio: 1, isRound: true },
  { label: 'Across a page', ratio: 3.2 },
  { label: 'On a phone', ratio: 9 / 14 },
] as const;

/** Says what has to stay in view, and shows right away what that means. */
@Component({
  selector: 'content-focus-tools',
  imports: [Button, PictureArtwork, TextPipe],
  template: `
    <p>
      {{
        'Press what matters most, such as a face. It stays in view wherever the edges are cut off.'
          | text
      }}
    </p>
    @if (editing.picture(); as picture) {
      <div class="places">
        @for (place of places(); track place.label) {
          <figure>
            <svg
              aria-hidden="true"
              [class.round]="place.isRound"
              [contentPictureArtwork]="picture.src"
              [size]="picture"
              [edit]="editing.edit()"
              [part]="place.part"
              [style.aspect-ratio]="place.ratio"
            ></svg>
            <figcaption>{{ place.label | text }}</figcaption>
          </figure>
        }
      </div>
    }
    @if (editing.edit().focus) {
      <button type="button" dsButton variant="ghost" (click)="forget()">
        {{ 'Use the middle again' | text }}
      </button>
    }
  `,
  styleUrls: ['../tools.scss', './focus-tools.scss'],
})
export class FocusTools {
  protected readonly editing = inject(PictureEditing);

  protected readonly places = computed(() => {
    const edit = this.editing.edit();
    return PLACES.map((place) => ({
      isRound: false,
      ...place,
      part: frameAround(
        place.ratio,
        edit.crop,
        this.editing.size(),
        focusAfterCrop(edit),
      ),
    }));
  });

  protected forget(): void {
    this.editing.change({ ...this.editing.edit(), focus: undefined });
  }
}
