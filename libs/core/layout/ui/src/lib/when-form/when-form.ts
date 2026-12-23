import { Component, computed, inject, input, output } from '@angular/core';
import { Condition } from '@marketplace/core/configuration/util';
import { PageClock, whyNobody } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';

/** Something a condition can name, such as a group of people. */
export interface NamedChoice {
  readonly name: string;
  readonly label: string;
}

const PEOPLE = [
  { value: 'everybody', label: 'Everybody', when: {} },
  { value: 'visitors', label: 'Visitors only', when: { signedIn: false } },
  {
    value: 'signed-in',
    label: 'Signed-in people only',
    when: { signedIn: true },
  },
  {
    value: 'companies',
    label: 'Companies only',
    when: { signedIn: true, company: true },
  },
  {
    value: 'private',
    label: 'Not for companies',
    when: { signedIn: true, company: false },
  },
] as const;

/**
 * Who sees something, and when:
 * `<core-when-form [when]="section.when" (changed)="change({ when: $event })" />`.
 *
 * A change applies at once. When nothing is chosen any more, there is no
 * condition: then everybody sees it all the time.
 */
@Component({
  selector: 'core-when-form',
  imports: [Alert, Checkbox, FormField, Input, Select, TextPipe],
  templateUrl: './when-form.html',
  styleUrl: './when-form.scss',
})
export class WhenForm {
  private readonly clock = inject(PageClock);

  readonly when = input<Condition>();
  /** The groups of people this market has. */
  readonly audiences = input<readonly NamedChoice[]>([]);
  /** Leave it out where a page is never about one listing. */
  readonly listingTypes = input<readonly NamedChoice[]>([]);
  readonly locked = input(false);
  readonly changed = output<Condition | undefined>();

  protected readonly people = PEOPLE;
  protected readonly condition = computed(() => this.when() ?? {});
  protected readonly who = computed(() => {
    const { signedIn, company } = this.condition();
    if (company !== undefined) return company ? 'companies' : 'private';
    if (signedIn === undefined) return 'everybody';
    return signedIn ? 'signed-in' : 'visitors';
  });
  protected readonly lists = computed(() => {
    const { audiences = [], listingTypes = [] } = this.condition();
    return [
      {
        key: 'audiences' as const,
        legend: 'Only these groups of people',
        choices: withUnknown(this.audiences(), audiences),
        chosen: audiences,
      },
      {
        key: 'listingTypes' as const,
        legend: 'Only for these kinds of listing',
        choices: withUnknown(this.listingTypes(), listingTypes),
        chosen: listingTypes,
      },
    ].filter(({ choices }) => choices.length);
  });
  protected readonly times = computed(() => {
    const { from, until } = this.condition();
    return [
      { key: 'from' as const, label: 'From', value: toField(from) },
      { key: 'until' as const, label: 'Until', value: toField(until) },
    ];
  });
  protected readonly problem = computed(() =>
    whyNobody(this.when(), this.clock.now()),
  );
  /** It is open when there is something in it. */
  protected readonly isSpecial = computed(() => {
    const { permission, experiment } = this.condition();
    return Boolean(permission ?? experiment);
  });

  protected choosePeople(value: string): void {
    const chosen = PEOPLE.find((one) => one.value === value) ?? PEOPLE[0];
    this.change({ signedIn: undefined, company: undefined, ...chosen.when });
  }

  protected toggle(
    key: 'audiences' | 'listingTypes',
    name: string,
    isOn: boolean,
  ): void {
    const others = (this.condition()[key] ?? []).filter((one) => one !== name);
    this.change({ [key]: isOn ? [...others, name] : others });
  }

  protected setTime(key: 'from' | 'until', value: string): void {
    this.change({ [key]: value ? new Date(value).toISOString() : undefined });
  }

  protected setTest(name: string, group: string): void {
    this.change({
      experiment: name ? { name, group: group === 'b' ? 'b' : 'a' } : undefined,
    });
  }

  protected change(changes: Partial<Condition>): void {
    const kept = Object.entries({ ...this.condition(), ...changes }).filter(
      ([, value]) =>
        value !== undefined &&
        value !== '' &&
        !(Array.isArray(value) && !value.length),
    );
    this.changed.emit(kept.length ? Object.fromEntries(kept) : undefined);
  }
}

/** One that is chosen and gone stays, so somebody can take it away. */
function withUnknown(
  known: readonly NamedChoice[],
  chosen: readonly string[],
): readonly NamedChoice[] {
  const unknown = chosen.filter((name) =>
    known.every((one) => one.name !== name),
  );
  return [...known, ...unknown.map((name) => ({ name, label: name }))];
}

/** As the field wants it: in the time of whoever looks, without a zone. */
function toField(moment: string | undefined): string {
  const date = new Date(moment ?? '');
  if (Number.isNaN(date.getTime())) return '';
  const shift = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - shift).toISOString().slice(0, 16);
}
