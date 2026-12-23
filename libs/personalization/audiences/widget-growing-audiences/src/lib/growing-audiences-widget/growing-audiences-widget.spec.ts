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
  AudiencesSeed,
  provideAudiencesFakes,
} from '@marketplace/personalization/audiences/testing';
import { GrowingAudiencesWidget } from '../growing-audiences-widget/growing-audiences-widget';

describe(GrowingAudiencesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountGrowingAudiences({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(segmentMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountGrowingAudiences({ label: 'In a tab' });

    await screen.findAllByText(segmentMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Growing audiences' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountGrowingAudiences({
      seed: { segments: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No audience yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountGrowingAudiences({ seed: { segments: [] } });

    const words = await screen.findByText('No audience yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountGrowingAudiences({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountGrowingAudiences();

    expect(
      (await screen.findAllByText(segmentMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountGrowingAudiences({
    seed = { segments: segmentMother.list(4, { status: 'active', size: 7 }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AudiencesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAudiencesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SegmentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(GrowingAudiencesWidget);
    return repository;
  }
});
