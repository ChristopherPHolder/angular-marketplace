import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';

/** Pictures of a block, each with a description for people who can't see it. */
@Component({
  selector: 'core-pictures-fields',
  imports: [Icon, Input, MediaImage, TextPipe],
  template: `
    <ul>
      @for (picture of pictures(); track $index) {
        <li>
          <core-media-image ratio="4 / 3" [picture]="picture" />
          <input
            dsInput
            [attr.aria-label]="'What is on the picture' | text"
            [placeholder]="'What is on the picture' | text"
            [value]="picture.alt"
            [disabled]="disabled()"
            (valueChange)="describe($index, $event)"
          />
          <div>
            <button
              type="button"
              [attr.aria-label]="'Move to the front' | text"
              [disabled]="disabled() || $first"
              (click)="moveForward($index)"
            >
              <ds-icon name="arrow-left" [size]="18" />
            </button>
            <button
              type="button"
              [attr.aria-label]="'Choose another picture' | text"
              [disabled]="disabled()"
              (click)="replace($index)"
            >
              <ds-icon name="refresh" [size]="18" />
            </button>
            <button
              type="button"
              [attr.aria-label]="'Remove this picture' | text"
              [disabled]="disabled()"
              (click)="changed.emit(pictures().toSpliced($index, 1))"
            >
              <ds-icon name="trash" [size]="18" />
            </button>
          </div>
        </li>
      }
    </ul>
    @if (hasRoom()) {
      <button type="button" class="add" [disabled]="disabled()" (click)="add()">
        <ds-icon name="image" /> {{ 'Choose a picture' | text }}
      </button>
    }
  `,
  styleUrl: './pictures-fields.scss',
})
export class PicturesFields {
  readonly pictures = input.required<readonly Picture[]>();
  readonly most = input(24);
  readonly disabled = input(false);
  readonly changed = output<readonly Picture[]>();
  readonly pictureWanted = output<(picture: Picture) => void>();

  protected readonly hasRoom = computed(
    () => this.pictures().length < this.most(),
  );

  protected describe(at: number, alt: string): void {
    this.changed.emit(
      this.pictures().with(at, { ...this.pictures()[at], alt }),
    );
  }

  protected moveForward(at: number): void {
    const all = this.pictures();
    this.changed.emit(all.with(at - 1, all[at]).with(at, all[at - 1]));
  }

  protected replace(at: number): void {
    this.pictureWanted.emit((picture) =>
      this.changed.emit(this.pictures().with(at, picture)),
    );
  }

  protected add(): void {
    this.pictureWanted.emit((picture) =>
      this.changed.emit([...this.pictures(), picture]),
    );
  }
}
