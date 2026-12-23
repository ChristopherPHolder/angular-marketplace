import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { TextPipe, TimePipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import {
  VENUE_EVENT_KIND_OPTIONS,
  VenueEvent,
  VenueEventDraft,
  VenueEventKind,
} from '@marketplace/entities/venue-event/model';
import { Venue } from '@marketplace/entities/venue/model';
import { isDay } from '@marketplace/toolkit/dates';
import {
  inTheWay,
  momentsOf,
  typedTimes,
} from '@marketplace/venues/events/util';

/** What somebody says about an event before there are prices. */
export type EventFactsValue = Pick<
  VenueEventDraft,
  | 'title'
  | 'subtitle'
  | 'kind'
  | 'venueId'
  | 'startsAt'
  | 'endsAt'
  | 'doorsAt'
  | 'description'
  | 'fromAge'
  | 'ticketsEach'
  | 'resaleLimit'
>;

/** Asks what it is, where and when, and says at once what is in the way. */
@Component({
  selector: 'venues-event-facts',
  imports: [Alert, SchemaForm, TextPipe, TimePipe],
  template: `
    @for (other of conflicts(); track other.id) {
      <ds-alert tone="warning">
        {{
          '“{title}” is in this hall at that time, or the crew has no time in between.'
            | text: { title: other.title }
        }}
        {{ other.startsAt | time: 'with-day' }}
      </ds-alert>
    }
    <core-schema-form
      [schema]="schema()"
      [value]="start()"
      [submitLabel]="submitLabel() | text"
      [busy]="busy()"
      (valueChange)="values.emit($event)"
      (submitted)="submit($event)"
    />
  `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class EventFacts {
  /** One that is planned already, or one to start from. */
  readonly event = input<VenueEvent>();
  readonly halls = input.required<readonly Venue[]>();
  /** What else is planned around that day. */
  readonly others = input<readonly VenueEvent[]>([]);
  /** What is typed so far, from `values`. */
  readonly typed = input<FormValues>({});
  /** The plan of another evening may overlap with the one it comes from. */
  readonly isCopy = input(false);
  readonly submitLabel = input('Save');
  readonly busy = input(false);
  readonly values = output<FormValues>();
  readonly submitted = output<EventFactsValue>();

  protected readonly start = computed((): FormValues => {
    const event = this.event();
    if (!event)
      return {
        kind: 'concert',
        starts: '20:00',
        ends: '22:30',
        doors: '19:00',
        ticketsEach: 8,
        resaleLimit: 100,
      };
    const { day, starts, ends, doors = '' } = typedTimes(event);
    return {
      title: event.title,
      subtitle: event.subtitle ?? '',
      kind: event.kind,
      venueId: event.venueId,
      day: this.isCopy() ? '' : day,
      starts,
      ends,
      doors,
      description: event.description ?? '',
      fromAge: event.fromAge || null,
      ticketsEach: event.ticketsEach,
      resaleLimit: event.resaleLimit,
    };
  });
  protected readonly schema = computed(
    (): FormSchema => ({
      fields: [
        {
          name: 'title',
          label: 'What it is called',
          type: 'text',
          required: true,
          max: 100,
        },
        { name: 'subtitle', label: 'Second line', type: 'text', max: 140 },
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: VENUE_EVENT_KIND_OPTIONS.map(({ value, label }) => ({
            value,
            label,
          })),
        },
        {
          name: 'venueId',
          label: 'Hall',
          type: 'choice',
          required: true,
          options: this.halls().map(({ id, name, city }) => ({
            value: id,
            label: `${name}, ${city}`,
          })),
        },
        { name: 'day', label: 'Day', type: 'date', required: true },
        { name: 'doors', label: 'Doors open', type: 'time' },
        { name: 'starts', label: 'Starts', type: 'time', required: true },
        {
          name: 'ends',
          label: 'Ends',
          type: 'time',
          required: true,
          help: 'Past midnight is fine: 01:00 is the next day.',
        },
        {
          name: 'description',
          label: 'What people should know',
          type: 'long-text',
          max: 2000,
        },
        {
          name: 'fromAge',
          label: 'From which age',
          type: 'number',
          min: 0,
          max: 99,
          unit: 'years',
        },
        {
          name: 'ticketsEach',
          label: 'Tickets for one person',
          type: 'number',
          required: true,
          min: 1,
          max: 50,
        },
        {
          name: 'resaleLimit',
          label: 'Resale up to',
          type: 'number',
          required: true,
          min: 0,
          max: 200,
          unit: '%',
          help: 'Of the price it was bought for. 0 means nobody can sell theirs.',
        },
      ],
    }),
  );
  protected readonly conflicts = computed(() => {
    const values = { ...this.start(), ...this.typed() };
    const times = this.timesIn(values);
    return times
      ? inTheWay(
          {
            ...times,
            id: this.isCopy() ? undefined : this.event()?.id,
            venueId: textOf(values, 'venueId'),
          },
          this.others(),
        )
      : [];
  });

  protected submit(values: FormValues): void {
    const times = this.timesIn(values);
    if (!times) return;
    const text = (name: string) => textOf(values, name);
    // What was emptied is sent as empty: a missing value would mean "as before".
    this.submitted.emit({
      ...times,
      doorsAt: times.doorsAt ?? '',
      title: text('title'),
      subtitle: text('subtitle'),
      kind: text('kind') as VenueEventKind,
      venueId: text('venueId'),
      description: text('description'),
      fromAge: Number(values['fromAge']),
      ticketsEach: Number(values['ticketsEach']),
      resaleLimit: Number(values['resaleLimit']),
    });
  }

  private timesIn(values: FormValues) {
    const [day, starts, ends, doors] = ['day', 'starts', 'ends', 'doors'].map(
      (name) => textOf(values, name),
    );
    return isDay(day) && starts && ends
      ? momentsOf({ day, starts, ends, doors: doors || undefined })
      : undefined;
  }
}

const textOf = (values: FormValues, name: string) =>
  String(values[name] ?? '').trim();
