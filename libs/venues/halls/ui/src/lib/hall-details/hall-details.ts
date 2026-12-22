import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  VENUE_KIND_OPTIONS,
  Venue,
  VenueKind,
} from '@marketplace/entities/venue/model';

/** What somebody can say about a hall, next to its plan. */
export type HallDetails = Pick<Venue, 'name' | 'kind' | 'city'> &
  Partial<Pick<Venue, 'description' | 'rooms' | 'access'>>;

const BASICS: FormSchema['fields'] = [
  { name: 'name', label: 'Name', type: 'text', required: true, max: 80 },
  {
    name: 'kind',
    label: 'Kind',
    type: 'choice',
    required: true,
    options: VENUE_KIND_OPTIONS.map(({ value, label }) => ({ value, label })),
  },
  { name: 'city', label: 'City', type: 'text', required: true, max: 80 },
];
const MORE: FormSchema['fields'] = [
  {
    name: 'description',
    label: 'What people should know',
    type: 'long-text',
    max: 800,
  },
  {
    name: 'rooms',
    label: 'Other rooms',
    type: 'long-text',
    help: 'One on each line, such as a dressing room or the foyer.',
  },
  {
    name: 'access',
    label: 'Without barriers',
    type: 'long-text',
    help: 'One on each line, such as a lift or a hearing loop.',
  },
];

/** The words about a hall. A new one only needs the first three. */
@Component({
  selector: 'venues-hall-details',
  imports: [SchemaForm, TextPipe],
  template: `
    <core-schema-form
      [schema]="schema()"
      [value]="start()"
      [submitLabel]="submitLabel() | text"
      [busy]="busy()"
      (submitted)="submit($event)"
    />
  `,
})
export class HallDetailsForm {
  /** Missing for a new one. */
  readonly venue = input<Venue>();
  readonly submitLabel = input('Save');
  readonly busy = input(false, { transform: booleanAttribute });
  readonly submitted = output<HallDetails>();

  protected readonly schema = computed(
    (): FormSchema => ({
      fields: this.venue() ? [...BASICS, ...MORE] : BASICS,
    }),
  );
  protected readonly start = computed((): FormValues => {
    const venue = this.venue();
    if (!venue) return { kind: 'theatre' };
    const { name, kind, city, description = '', rooms, access } = venue;
    return {
      name,
      kind,
      city,
      description,
      rooms: rooms.join('\n'),
      access: access.join('\n'),
    };
  });

  protected submit(values: FormValues): void {
    const text = (name: string) => String(values[name] ?? '').trim();
    const lines = (name: string) => [
      ...new Set(
        text(name)
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean),
      ),
    ];
    this.submitted.emit({
      name: text('name'),
      kind: text('kind') as VenueKind,
      city: text('city'),
      ...(this.venue() && {
        description: text('description'),
        rooms: lines('rooms'),
        access: lines('access'),
      }),
    });
  }
}
