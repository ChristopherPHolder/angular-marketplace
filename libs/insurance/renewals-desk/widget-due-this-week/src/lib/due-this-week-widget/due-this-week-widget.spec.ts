import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CoverRepositoryFake,
  coverMother,
} from '@marketplace/entities/cover/testing';
import {
  RenewalsDeskSeed,
  provideRenewalsDeskFakes,
} from '@marketplace/insurance/renewals-desk/testing';
import { DueThisWeekWidget } from '../due-this-week-widget/due-this-week-widget';

describe(DueThisWeekWidget, () => {
  it('counts down to the next one', async () => {
    mountDueThisWeek();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountDueThisWeek({ seed: { covers: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('No cover is ending')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountDueThisWeek({ seed: { covers: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No cover is ending');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDueThisWeek({ seed: { covers: [] } });

    const words = await screen.findByText('No cover is ending');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDueThisWeek({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountDueThisWeek({
    seed = {
      covers: [
        coverMother.build({
          id: 'demo:1',
          status: 'active',
          endsAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RenewalsDeskSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRenewalsDeskFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CoverRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DueThisWeekWidget);
    return repository;
  }
});
