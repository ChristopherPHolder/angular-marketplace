import { Component, computed, input, linkedSignal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { LivePreview } from '../live-preview/live-preview';

/** The same page twice: as it was, and as it becomes. Next to each other where there is room. */
@Component({
  selector: 'studio-before-and-after',
  imports: [LivePreview, SegmentedControl, SegmentedOption, TextPipe],
  templateUrl: './before-and-after.html',
  styleUrl: './before-and-after.scss',
})
export class BeforeAndAfter {
  readonly market = input.required<string>();
  readonly pages =
    input.required<
      readonly { readonly label: string; readonly path: string }[]
    >();
  /** Whole sections, on top of what people see now. */
  readonly before = input<Options>({});
  readonly after = input<Options>({});
  readonly beforeLabel = input('Before');
  readonly afterLabel = input('After');

  private readonly first = computed(() => this.pages()[0]?.label ?? '');
  /** Stays when a page joins later, such as the first listing. */
  protected readonly chosen = linkedSignal(this.first);
  protected readonly path = computed(
    () => this.pages().find(({ label }) => label === this.chosen())?.path ?? '',
  );
}
