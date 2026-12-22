import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';
import { NumberInput } from '@marketplace/design-system/number-input';
import { durationUnit, readDuration } from '../duration';

/** In the sell form. Nobody should have to count 135 minutes, so hours and minutes are apart. */
@Component({
  selector: 'field-duration-form-input',
  imports: [Input, NumberInput, TextPipe],
  templateUrl: './duration-form-input.html',
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 3);
    }
    label {
      display: flex;
      flex: 1 1 8em;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
    input {
      min-inline-size: 4em;
    }
  `,
})
export class DurationFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readDuration,
  });
  readonly valueChange = output<number | undefined>();

  protected readonly read = readDuration;
  protected readonly isClock = computed(() =>
    ['min', 'h'].includes(durationUnit(this.attribute().unit)),
  );
  private readonly minutesPerUnit = computed(() =>
    durationUnit(this.attribute().unit) === 'h' ? 60 : 1,
  );
  /** 90 minutes stay 90 minutes when somebody typed them like that. */
  protected readonly draft = linkedSignal<number | undefined, Draft>({
    source: this.value,
    computation: (value, previous) =>
      previous && this.durationOf(previous.value) === value
        ? previous.value
        : draftOf((value ?? 0) * this.minutesPerUnit()),
  });

  protected type(changes: Partial<Draft>): void {
    this.draft.update((draft) => ({ ...draft, ...changes }));
    this.valueChange.emit(this.durationOf(this.draft()));
  }

  private durationOf({ hours, minutes }: Draft): number | undefined {
    const all = Number(hours) * 60 + Number(minutes);
    return readDuration(all / this.minutesPerUnit());
  }
}

interface Draft {
  readonly hours: string;
  readonly minutes: string;
}

function draftOf(all: number): Draft {
  const minutes = Math.round(all);
  return {
    hours: String(Math.floor(minutes / 60) || ''),
    minutes: String(minutes % 60 || ''),
  };
}
