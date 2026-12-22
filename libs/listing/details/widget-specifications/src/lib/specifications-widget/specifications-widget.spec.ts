import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  apartment,
  createApartmentValues,
  provideFieldRegistryFake,
} from '@marketplace/core/catalog/testing';
import { useMarket } from '@marketplace/core/configuration/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  DetailsSeed,
  provideDetailsFakes,
} from '@marketplace/listing/details/testing';
import { SpecificationsOptions } from '../specifications-options';
import { SpecificationsSettings } from '../specifications-settings/specifications-settings';
import { SpecificationsWidget } from '../specifications-widget/specifications-widget';

const listing = listingMother.build({
  id: 'demo:1',
  type: 'apartment',
  attributes: createApartmentValues(),
});

describe(SpecificationsWidget, () => {
  it('opens one group after the other', async () => {
    mountSpecifications({ design: 'accordion' });
    const energy = await screen.findByText('Energy');
    expect(energy.closest('details')?.open).toBe(false);

    await userEvent.click(energy);

    await expect.poll(() => energy.closest('details')?.open).toBe(true);
  });

  it('has a line for everything the seller filled in', async () => {
    mountSpecifications({ design: 'table' });

    await screen.findByText('Floor area');
    expect(screen.getByText('Heating')).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountSpecifications({
      seed: { listings: [{ ...listing, attributes: {} }] },
    });

    const words = await screen.findByText(
      'Nothing more is known about this one yet',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSpecifications({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'Nothing more is known about this one yet',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountSpecifications({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSpecifications({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['table', 'accordion'])(
    'says what matters as “%s”',
    async (design) => {
      mountSpecifications({ design });

      expect((await screen.findAllByText('Floor area')).length).toBeGreaterThan(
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

  function mountSpecifications({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DetailsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideDetailsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideFieldRegistryFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    useMarket({ market: 'wheels', catalog: { apartment } });
    TestBed.createComponent(SpecificationsWidget);
    return repository;
  }

  function mountSettings(options: Partial<SpecificationsOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<SpecificationsOptions>) => void>();
    TestBed.createComponent(SpecificationsSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
