import { Component, computed, input, output } from '@angular/core';
import type { LoyaltyRules } from '@marketplace/core/configuration/util';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { fromPointValues, toPointValues } from './point-values';

const SCHEMA: FormSchema = {
  fields: [
    {
      name: 'pointsPerUnit',
      label: 'Points for each euro, dollar or whatever you count in',
      type: 'number',
      required: true,
      min: 0.1,
      max: 1000,
    },
    {
      name: 'validMonths',
      label: 'Points are lost after',
      type: 'number',
      unit: 'months',
      required: true,
      min: 1,
      max: 120,
    },
    {
      name: 'levels',
      label: 'Levels',
      type: 'group',
      title: 'Level {number}',
      addLabel: 'Add a level',
      least: 1,
      most: 6,
      fields: [
        { name: 'name', label: 'Name', type: 'text', required: true, max: 40 },
        {
          name: 'from',
          label: 'From how many points in a year',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'factor',
          label: 'Points count this many times',
          type: 'number',
          min: 1,
          max: 10,
        },
        {
          name: 'perks',
          label: 'What it brings',
          help: 'One on each line',
          type: 'long-text',
        },
      ],
    },
    {
      name: 'rewards',
      label: 'Rewards',
      type: 'group',
      title: 'Reward {number}',
      addLabel: 'Add a reward',
      most: 40,
      fields: [
        { name: 'name', label: 'Name', type: 'text', required: true, max: 80 },
        {
          name: 'points',
          label: 'Points it takes',
          type: 'number',
          required: true,
          min: 1,
        },
        {
          name: 'kind',
          label: 'What it is',
          type: 'choice',
          required: true,
          options: [
            { value: 'free-delivery', label: 'Free delivery' },
            { value: 'amount', label: 'An amount off' },
            { value: 'percentage', label: 'A percentage off' },
            { value: 'gift', label: 'A gift' },
          ],
        },
        {
          name: 'value',
          label: 'How much off',
          type: 'number',
          min: 0.01,
        },
      ],
    },
  ],
};

/** What a market gives for points: how many, which levels, and what they buy. */
@Component({
  selector: 'studio-point-rules',
  imports: [SchemaForm, TextPipe],
  template: `
    <h2>{{ 'Points and rewards' | text }}</h2>
    <p>
      {{
        'What people collect when they buy, and what they get for it. Changes count for new orders and old ones.'
          | text
      }}
    </p>
    <core-schema-form
      [schema]="schema"
      [value]="values()"
      submitLabel="Keep these rules"
      (submitted)="keep($event)"
    />
  `,
  styles: `
    h2 {
      margin: 0;
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
    p {
      max-inline-size: 60ch;
      color: var(--color-text-muted);
    }
  `,
})
export class PointRules {
  readonly rules = input.required<LoyaltyRules>();
  readonly changed = output<LoyaltyRules>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(() => toPointValues(this.rules()));

  protected keep(values: FormValues): void {
    this.changed.emit(fromPointValues(values));
  }
}
