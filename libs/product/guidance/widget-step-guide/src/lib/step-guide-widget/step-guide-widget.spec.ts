import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  GuidanceSeed,
  provideGuidanceFakes,
} from '@marketplace/product/guidance/testing';
import { StepGuideWidget } from '../step-guide-widget/step-guide-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'setup-steps': [
      'Unpack | Check that all parts are there',
      'Put it together | Tighten the screws last',
      'Switch it on | Let it run for a minute before first use',
    ],
  },
});

describe(StepGuideWidget, () => {
  it('numbers the steps in their order', async () => {
    mountStepGuide();

    const steps = await screen.findAllByRole('listitem');
    expect(steps).toHaveLength(3);
    expect(steps[1].textContent).toMatch(/^\s*2\s*Put it together/);
  });

  it('disappears when there is nothing to show', async () => {
    mountStepGuide({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText('It is ready to use');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountStepGuide({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('It is ready to use');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountStepGuide({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountStepGuide({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountStepGuide();

    expect((await screen.findAllByText('Unpack')).length).toBeGreaterThan(0);
  });

  function mountStepGuide({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: GuidanceSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideGuidanceFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(StepGuideWidget);
    return repository;
  }
});
