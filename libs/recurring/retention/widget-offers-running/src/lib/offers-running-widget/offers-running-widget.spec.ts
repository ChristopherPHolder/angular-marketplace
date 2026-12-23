import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SegmentRepositoryFake,
  segmentMother,
} from '@marketplace/entities/segment/testing';
import {
  RetentionSeed,
  provideRetentionFakes,
} from '@marketplace/recurring/retention/testing';
import { OffersRunningWidget } from '../offers-running-widget/offers-running-widget';

describe(OffersRunningWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountOffersRunning({
      seed: { segments: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No offer is running');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOffersRunning({ seed: { segments: [] } });

    const words = await screen.findByText('No offer is running');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOffersRunning({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOffersRunning();

    expect(
      (await screen.findAllByText(segmentMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountOffersRunning({
    seed = { segments: segmentMother.list(4, { status: 'active' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RetentionSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRetentionFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SegmentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OffersRunningWidget);
    return repository;
  }
});
