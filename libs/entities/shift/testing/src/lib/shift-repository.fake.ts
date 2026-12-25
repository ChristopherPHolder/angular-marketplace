import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { ShiftRepository } from '@marketplace/entities/shift/data-access';
import {
  Shift,
  ShiftDraft,
  SHIFT_KIND,
} from '@marketplace/entities/shift/model';
import { shiftMother } from './shift.mother';

/** Keeps shifts in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class ShiftRepositoryFake extends KindRepositoryFake<Shift, ShiftDraft> {
  readonly kind = SHIFT_KIND;
  protected readonly mother = shiftMother;
}

export function provideShiftRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ShiftRepositoryFake,
    { provide: ShiftRepository, useExisting: ShiftRepositoryFake },
  ]);
}
