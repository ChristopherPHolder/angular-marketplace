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
import { RetentionWidget } from '../retention-widget/retention-widget';

describe(RetentionWidget, () => {
  it('adds up what counts', async () => {
    mountRetention();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountRetention({ seed: { covers: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No renewals yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRetention({ seed: { covers: [] } });

    const words = await screen.findByText('No renewals yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRetention({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountRetention({
    seed = { covers: coverMother.list(4, { status: 'active' }) },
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
    TestBed.createComponent(RetentionWidget);
    return repository;
  }
});
