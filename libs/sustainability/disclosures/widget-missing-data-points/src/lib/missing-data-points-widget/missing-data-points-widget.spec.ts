import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ReportRepositoryFake,
  reportMother,
} from '@marketplace/entities/report/testing';
import {
  DisclosuresSeed,
  provideDisclosuresFakes,
} from '@marketplace/sustainability/disclosures/testing';
import { MissingDataPointsWidget } from '../missing-data-points-widget/missing-data-points-widget';

describe(MissingDataPointsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountMissingDataPoints({ options: { count: 2 } });

    await screen.findAllByText(reportMother.list(1)[0].title);
    expect(screen.queryByText(reportMother.list(3)[2].title)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountMissingDataPoints({ label: 'In a tab' });

    await screen.findAllByText(reportMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Data points missing' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountMissingDataPoints({
      seed: { reports: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is missing');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMissingDataPoints({ seed: { reports: [] } });

    const words = await screen.findByText('Nothing is missing');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMissingDataPoints({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountMissingDataPoints();

    expect(
      (await screen.findAllByText(reportMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountMissingDataPoints({
    seed = { reports: reportMother.list(4, { status: 'draft' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DisclosuresSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDisclosuresFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ReportRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MissingDataPointsWidget);
    return repository;
  }
});
