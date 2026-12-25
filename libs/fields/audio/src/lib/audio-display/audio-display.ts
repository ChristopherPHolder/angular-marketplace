import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { LengthPipe } from '@marketplace/fields/shared';
import { AudioValue, readAudio } from '../audio';

/** Audio on the page of a listing. */
@Component({
  selector: 'field-audio-display',
  imports: [LengthPipe, TextPipe],
  template: `
    @if (value(); as audio) {
      @if (audio.url) {
        <figure>
          <figcaption>
            {{ audio.title | text }} {{ audio.seconds | length }}
          </figcaption>
          <!-- Nothing loads until somebody wants to hear it. -->
          <audio
            controls
            preload="none"
            [src]="audio.url"
            [attr.aria-label]="audio.title || attribute().label | text"
          ></audio>
        </figure>
      }
    }
  `,
  styles: `
    figure {
      margin: 0;
    }
    figcaption {
      margin-block-end: var(--space);
    }
    audio {
      display: block;
      inline-size: 100%;
      max-inline-size: 28em;
    }
  `,
})
export class AudioDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<AudioValue | undefined, unknown>(undefined, {
    transform: readAudio,
  });
}
