import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { ArrangedPage } from '@marketplace/studio/layouts/data-access';
import { PageOutline } from '@marketplace/studio/layouts/ui';

/** Takes over what another page shows, after a look at it. */
@Component({
  selector: 'studio-arrange-like',
  imports: [Button, Dialog, FormField, PageOutline, Select, TextPipe],
  templateUrl: './arrange-like.html',
  styleUrl: './arrange-like.scss',
})
export class ArrangeLike {
  /** Those that have something on them. */
  readonly pages = input.required<readonly ArrangedPage[]>();
  readonly current = input<string>();
  readonly taken = output<string>();

  protected readonly isOpen = signal(false);
  protected readonly others = computed(() =>
    this.pages().filter(
      ({ block, widgets }) => widgets && block.name !== this.current(),
    ),
  );
  protected readonly chosen = linkedSignal(
    () => this.others()[0]?.block.name ?? '',
  );
  protected readonly model = computed(() =>
    this.others().find(({ block }) => block.name === this.chosen()),
  );

  protected placesOf({ configuration }: ArrangedPage): readonly string[] {
    return Object.keys(configuration?.slots ?? {});
  }

  protected take(): void {
    this.taken.emit(this.chosen());
    this.isOpen.set(false);
  }
}
