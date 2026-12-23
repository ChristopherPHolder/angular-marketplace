import {
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import { FilePicker } from '@marketplace/design-system/file-picker';
import { Input } from '@marketplace/design-system/input';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import {
  HANDOVER_POINTS,
  HandoverCheck as SignedCheck,
  HandoverMark,
  HandoverPoint,
} from '@marketplace/services/rentals/util';

type Notes = Partial<Record<HandoverPoint, string>>;

/**
 * Goes through a thing point by point, with both people next to it. What was
 * marked at the start is marked again at the end, so nobody pays for it.
 */
@Component({
  selector: 'services-handover-check',
  imports: [
    Button,
    FilePicker,
    Input,
    SegmentedControl,
    SegmentedOption,
    TextPipe,
  ],
  templateUrl: './handover-check.html',
  styleUrl: './handover-check.scss',
})
export class HandoverCheck {
  private readonly texts = inject(Texts);

  /** What was signed at the start, when this is the end. */
  readonly before = input<readonly HandoverMark[]>([]);
  readonly submitLabel = input.required<string>();
  readonly busy = input(false);
  readonly signed = output<Omit<SignedCheck, 'at'>>();

  protected readonly pictures = signal<readonly File[]>([]);
  private readonly notes = signal<Notes | undefined>(undefined);
  private readonly marks = computed(
    (): Notes =>
      this.notes() ??
      Object.fromEntries(this.before().map(({ point, note }) => [point, note])),
  );
  protected readonly points = computed(() =>
    HANDOVER_POINTS.map((name) => ({
      name,
      note: this.marks()[name],
      wasThere: this.before().some(({ point }) => point === name),
    })),
  );
  /** A mark without a word about it helps nobody later. */
  protected readonly isComplete = computed(() =>
    this.points().every(({ note }) => note === undefined || note.trim()),
  );

  protected readonly nameRemove = ({ name }: File) =>
    this.texts.text('Remove {name}', { name });

  protected setState(point: HandoverPoint, state: string): void {
    this.setNote(point, state === 'marked' ? '' : undefined);
  }

  protected setNote(point: HandoverPoint, note: string | undefined): void {
    this.notes.set({ ...this.marks(), [point]: note });
  }

  protected sign(): void {
    this.signed.emit({
      marks: this.points().flatMap(({ name, note }) =>
        note === undefined ? [] : [{ point: name, note: note.trim() }],
      ),
      pictures: this.pictures().length,
    });
  }
}
