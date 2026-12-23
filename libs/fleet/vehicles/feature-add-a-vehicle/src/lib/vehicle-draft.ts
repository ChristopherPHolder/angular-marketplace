import { Answers, FormValues } from '@marketplace/core/forms/util';
import { VehicleDraft } from '@marketplace/entities/vehicle/model';

/** What the page knows without asking. */
export interface VehicleStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function vehicleDraftFrom(
  values: FormValues,
  from: VehicleStart,
): VehicleDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    plate: answers.text('plate'),
    kind: answers.choice('kind', 'van'),
    payload: answers.number('payload'),
    kilometres: answers.number('kilometres'),
    inspectionDueAt: answers.day('inspectionDueAt'),
    electric: answers.isYes('electric'),
    note: answers.has('note') ? answers.text('note') : undefined,
  };
}
