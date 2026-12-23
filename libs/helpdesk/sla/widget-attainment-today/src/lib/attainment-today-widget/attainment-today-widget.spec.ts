import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CaseRepositoryFake,
  caseMother,
} from '@marketplace/entities/case/testing';
import { SlaSeed, provideSlaFakes } from '@marketplace/helpdesk/sla/testing';
import { AttainmentTodayWidget } from '../attainment-today-widget/attainment-today-widget';

describe(AttainmentTodayWidget, () => {
  it('adds up what counts', async () => {
    mountAttainmentToday();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountAttainmentToday({
      seed: { cases: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no cases');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountAttainmentToday({ seed: { cases: [] } });

    const words = await screen.findByText('There are no cases');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAttainmentToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountAttainmentToday({
    seed = { cases: caseMother.list(4, { status: 'solved' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SlaSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSlaFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CaseRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(AttainmentTodayWidget);
    return repository;
  }
});
