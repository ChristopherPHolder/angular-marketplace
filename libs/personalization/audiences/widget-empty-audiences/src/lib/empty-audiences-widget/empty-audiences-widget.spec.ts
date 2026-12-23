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
import { EmptyAudiencesWidget } from '../empty-audiences-widget/empty-audiences-widget';

describe(EmptyAudiencesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountEmptyAudiences({ options: { count: 2 } });

    await screen.findAllByText(segmentMother.list(1)[0].name);
    expect(screen.queryByText(segmentMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountEmptyAudiences({ label: 'In a tab' });

    await screen.findAllByText(segmentMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Empty audiences' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountEmptyAudiences({
      seed: { segments: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every audience has people');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountEmptyAudiences({ seed: { segments: [] } });

    const words = await screen.findByText('Every audience has people');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountEmptyAudiences({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountEmptyAudiences();

    expect(
      (await screen.findAllByText(segmentMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountEmptyAudiences({
    seed = { segments: segmentMother.list(4, { status: 'active', size: 0 }) },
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
    TestBed.createComponent(EmptyAudiencesWidget);
    return repository;
  }
});
