import {
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Switch } from '@marketplace/design-system/switch';
import {
  Version,
  VersionChoice,
  Versions,
  combine,
  leftInAll,
} from '@marketplace/selling/editor/util';
import { VersionChoices } from '../version-choices/version-choices';
import { VersionGrid } from '../version-grid/version-grid';

/**
 * How many there are of each version. Two choices make a table to fill in row by
 * row; with one or three it is a list, as it is with prices of their own.
 */
@Component({
  selector: 'selling-version-matrix',
  imports: [AmountPipe, Switch, TextPipe, VersionChoices, VersionGrid],
  templateUrl: './version-matrix.html',
  styleUrl: './version-matrix.scss',
})
export class VersionMatrix {
  protected readonly currency = inject(MarketStore).configuration().currency;

  readonly value = input.required<Versions>();
  /** How many photos the listing has, to say which one shows a version. */
  readonly photos = input(0);
  readonly changed = output<Versions>();

  protected readonly hasDetails = signal(false);
  private readonly named = computed(() =>
    this.value().choices.filter(({ values }) => values.length),
  );
  protected readonly isTable = computed(
    () => this.named().length === 2 && !this.hasDetails(),
  );
  protected readonly columns = computed(() => this.named()[1]);
  protected readonly rows = computed(() => {
    const [first, second] = this.named();
    return (first?.values ?? []).map((name) => ({
      name,
      cells: (second?.values ?? []).map((value) => ({
        value,
        version: this.value().versions.find(
          ({ values }) => values[0] === name && values[1] === value,
        ),
      })),
    }));
  });
  protected readonly all = computed(() => leftInAll(this.value()));

  protected choose(choices: readonly VersionChoice[]): void {
    this.changed.emit(combine(this.value(), choices));
  }

  protected setLeft(version: Version | undefined, event: Event): void {
    const left = Math.max(
      0,
      Math.floor(Number((event.target as HTMLInputElement).value) || 0),
    );
    if (version) this.put([{ ...version, left }]);
  }

  protected put(changed: readonly Version[]): void {
    const same = (one: Version, other: Version) =>
      one.values.join() === other.values.join();
    const value = this.value();
    this.changed.emit({
      ...value,
      versions: value.versions.map(
        (one) => changed.find((other) => same(one, other)) ?? one,
      ),
    });
  }
}
