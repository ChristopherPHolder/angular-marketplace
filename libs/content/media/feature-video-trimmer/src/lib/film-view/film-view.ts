import {
  Component,
  ElementRef,
  input,
  linkedSignal,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { FilmPart } from '@marketplace/content/media/util';
import { clockOf } from '@marketplace/content/media/ui';

/** Plays the film, all of it or only the part that stays. */
@Component({
  selector: 'content-film-view',
  imports: [Button, Icon, TextPipe],
  template: `
    <video
      #film
      playsinline
      preload="metadata"
      [src]="address()"
      [poster]="poster() ?? ''"
      [attr.aria-label]="label()"
      (loadedmetadata)="measured.emit(film.duration)"
      (timeupdate)="follow()"
      (play)="isPlaying.set(true)"
      (pause)="isPlaying.set(false)"
      (error)="isBroken.set(true)"
    ></video>
    @if (isBroken()) {
      <p role="alert">
        {{ 'This film can’t be played here. Its file may be gone.' | text }}
      </p>
    } @else {
      <div class="steps">
        <button type="button" dsButton variant="secondary" (click)="toggle()">
          <ds-icon [name]="isPlaying() ? 'pause' : 'play'" />
          {{ (isPlaying() ? 'Pause' : 'Play') | text }}
        </button>
        <button type="button" dsButton variant="ghost" (click)="playPart()">
          {{ 'Play what stays' | text }}
        </button>
        <span>{{ clock(now()) }}</span>
      </div>
    }
  `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 2);
    }

    video {
      inline-size: 100%;
      max-block-size: 30rem;
      aspect-ratio: 16 / 9;
      border-radius: var(--radius);
      background: black;
    }

    .steps {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
    }

    span {
      margin-inline-start: auto;
      font-variant-numeric: tabular-nums;
    }

    p {
      margin: 0;
      color: var(--color-danger);
    }
  `,
})
export class FilmView {
  readonly address = input.required<string>();
  readonly label = input.required<string>();
  readonly poster = input<string>();
  readonly part = input.required<FilmPart>();
  /** The second it stands at. */
  readonly now = model(0);
  /** How long it really is, once the browser knows. */
  readonly measured = output<number>();

  protected readonly isPlaying = signal(false);
  protected readonly isBroken = linkedSignal({
    source: this.address,
    computation: () => false,
  });
  protected readonly clock = clockOf;
  private readonly film =
    viewChild.required<ElementRef<HTMLVideoElement>>('film');
  /** Whether it stops where the part ends. */
  private onlyPart = false;

  seek(moment: number): void {
    this.film().nativeElement.currentTime = moment;
    this.now.set(moment);
  }

  protected toggle(): void {
    this.onlyPart = false;
    const film = this.film().nativeElement;
    if (this.isPlaying()) film.pause();
    else void film.play();
  }

  protected playPart(): void {
    this.seek(this.part().from);
    this.onlyPart = true;
    void this.film().nativeElement.play();
  }

  protected follow(): void {
    const film = this.film().nativeElement;
    this.now.set(film.currentTime);
    if (this.onlyPart && film.currentTime >= this.part().to) {
      this.onlyPart = false;
      film.pause();
    }
  }
}
