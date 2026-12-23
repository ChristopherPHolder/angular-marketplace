import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ticketMother } from '@marketplace/entities/ticket/testing';
import {
  EntrySeed,
  provideEntryFakes,
} from '@marketplace/venues/entry/testing';
import { PeopleInsideWidget } from '../people-inside-widget/people-inside-widget';

describe(PeopleInsideWidget, () => {
  it('counts what there is', async () => {
    mountPeopleInside();
    const label = await screen.findByText('Inside');

    await expect
      .poll(() => label.closest('ds-stat')?.textContent)
      .toContain('3');
  });

  function mountPeopleInside({
    seed = { tickets: ticketMother.list(3, { status: 'inside' }) },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: EntrySeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideEntryFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(PeopleInsideWidget);
  }
});
