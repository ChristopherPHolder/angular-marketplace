import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { policyTitle } from '@marketplace/entities/policy/model';
import {
  PolicyRepositoryFake,
  policyMother,
} from '@marketplace/entities/policy/testing';
import {
  PhotoStandardsSeed,
  providePhotoStandardsFakes,
} from '@marketplace/quality/photo-standards/testing';
import { GuidelineViewsWidget } from '../guideline-views-widget/guideline-views-widget';

const policy = policyMother.build({ id: 'demo:1', status: 'published' });

describe(GuidelineViewsWidget, () => {
  it('leads to all about it', async () => {
    mountGuidelineViews();

    const link = await screen.findByRole('link', {
      name: 'Open the photo guideline',
    });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/quality/photo-standards');
  });

  it('disappears when there is nothing to show', async () => {
    mountGuidelineViews({
      seed: { policies: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There is no guideline');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountGuidelineViews({ seed: { policies: [] } });

    const words = await screen.findByText('There is no guideline');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountGuidelineViews({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountGuidelineViews();

    expect(
      (await screen.findAllByText(policyTitle(policy))).length,
    ).toBeGreaterThan(0);
  });

  function mountGuidelineViews({
    seed = { policies: [policy] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PhotoStandardsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePhotoStandardsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PolicyRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(GuidelineViewsWidget);
    return repository;
  }
});
