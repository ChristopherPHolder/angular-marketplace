import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  AvailabilitySeed,
  provideAvailabilityFakes,
} from '@marketplace/listing/availability/testing';
import { StockLevelOptions } from '../stock-level-options';
import { StockLevelSettings } from '../stock-level-settings/stock-level-settings';
import { StockLevelWidget } from '../stock-level-widget/stock-level-widget';

const listing = listingMother.build({ id: 'demo:1', quantity: 12 });

describe(StockLevelWidget, () => {
  it('marks where this one stands', async () => {
    mountStockLevel();
    const here = await screen.findByText('Available', { selector: 'li' });

    expect(here.getAttribute('aria-current')).toBe('true');
  });

  it('needs a page that is about one', async () => {
    mountStockLevel({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountStockLevel({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['full', 'compact', 'steps', 'dial', 'badge'])(
    'says what matters as “%s”',
    async (design) => {
      mountStockLevel({ design });

      expect((await screen.findAllByText(/Available/)).length).toBeGreaterThan(
        0,
      );
    },
  );

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountStockLevel({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AvailabilitySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideAvailabilityFakes(seed),
        provideRouter([]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(StockLevelWidget);
    return repository;
  }

  function mountSettings(options: Partial<StockLevelOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<StockLevelOptions>) => void>();
    TestBed.createComponent(StockLevelSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
