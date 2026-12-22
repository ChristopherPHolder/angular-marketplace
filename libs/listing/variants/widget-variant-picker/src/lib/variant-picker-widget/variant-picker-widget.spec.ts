import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  VariantsSeed,
  provideVariantsFakes,
} from '@marketplace/listing/variants/testing';
import { VariantPickerOptions } from '../variant-picker-options';
import { VariantPickerSettings } from '../variant-picker-settings/variant-picker-settings';
import { VariantPickerWidget } from '../variant-picker-widget/variant-picker-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    variants: [
      'Colour=Moss #6b7d4f; Size=M | 4 | 1',
      'Colour=Moss #6b7d4f; Size=L | 0 | 1',
      'Colour=Sand #d8c3a5; Size=M | 2 | 2',
      'Colour=Sand #d8c3a5; Size=L | 7 | 2',
      'Colour=Ink #26313f; Size=M | 3 | 3',
    ],
  },
});

describe(VariantPickerWidget, () => {
  it('puts what somebody picks into the address', async () => {
    mountVariantPicker({ design: 'buttons' });

    await userEvent.click(await screen.findByRole('button', { name: 'Ink' }));

    expect(await screen.findByText('3 left')).toBeInstanceOf(HTMLElement);
    await expect
      .poll(() => TestBed.inject(Router).url)
      .toContain('variant=ink-m');
  });

  it('says what is sold out, and lets people look at it', async () => {
    mountVariantPicker({ design: 'matrix' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Moss L' }),
    );

    expect(await screen.findByText('Sold out')).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountVariantPicker({
      seed: { listings: [{ ...listing, attributes: {} }] },
    });

    const words = await screen.findByText('There is only one version of this');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountVariantPicker({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('There is only one version of this');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountVariantPicker({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountVariantPicker({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['buttons', 'swatches', 'images', 'matrix'])(
    'says what matters as “%s”',
    async (design) => {
      mountVariantPicker({ design });

      expect((await screen.findAllByText('4 left')).length).toBeGreaterThan(0);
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

  function mountVariantPicker({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: VariantsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideVariantsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(VariantPickerWidget);
    return repository;
  }

  function mountSettings(options: Partial<VariantPickerOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<VariantPickerOptions>) => void>();
    TestBed.createComponent(VariantPickerSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
