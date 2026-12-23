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
import { RulesAndConditionsWidget } from '../rules-and-conditions-widget/rules-and-conditions-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    conditions: [
      'Deposit | Paid back within five days of the return.',
      'Cancelling | Free up to two days before.',
      'Damage | Tell the seller the same day.',
    ],
  },
});

describe(RulesAndConditionsWidget, () => {
  it('opens what somebody wants to read', async () => {
    mountRulesAndConditions({ design: 'accordion' });
    const heading = await screen.findByText('Cancelling');
    expect(heading.closest('details')?.open).toBe(false);

    await userEvent.click(heading);

    await expect.poll(() => heading.closest('details')?.open).toBe(true);
  });

  it('has a heading for each text', async () => {
    mountRulesAndConditions({ design: 'boxes' });

    expect(
      await screen.findByRole('heading', { name: 'Cancelling', level: 3 }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Free up to two days before.')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountRulesAndConditions({
      seed: { listings: [{ ...listing, attributes: {} }] },
    });

    const words = await screen.findByText(
      'The usual rules of the market apply',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRulesAndConditions({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'The usual rules of the market apply',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountRulesAndConditions({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRulesAndConditions({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['accordion', 'boxes'])(
    'says what matters as “%s”',
    async (design) => {
      mountRulesAndConditions({ design });

      expect((await screen.findAllByText('Deposit')).length).toBeGreaterThan(0);
    },
  );

  function mountRulesAndConditions({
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
    TestBed.createComponent(RulesAndConditionsWidget);
    return repository;
  }
});
