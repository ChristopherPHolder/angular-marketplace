import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ShowcasesSeed,
  provideShowcasesFakes,
} from '@marketplace/blocks/showcases/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { BrandWallOptions } from '../brand-wall-options';
import { BrandWallSettings } from '../brand-wall-settings/brand-wall-settings';
import { BrandWallWidget } from '../brand-wall-widget/brand-wall-widget';

describe(BrandWallWidget, () => {
  it('shows the picture of a brand that has one', async () => {
    mountBrandWall({
      options: { brands: [{ brand: 'Alder & Sons', picture: 'data:,' }] },
    });

    expect(await screen.findByAltText('Alder & Sons')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('leads to what there is of a brand, or nowhere without an address', async () => {
    mountBrandWall({
      options: {
        brands: [
          { brand: 'Velmora', link: 'search/results?q=Velmora' },
          { brand: 'Tarnwick' },
        ],
      },
    });

    expect(await screen.findByRole('link', { name: 'Velmora' })).toHaveProperty(
      'search',
      '?q=Velmora',
    );
    expect(screen.queryByRole('link', { name: 'Tarnwick' })).toBeNull();
  });

  it.each(['logos', 'cards'])('says what matters as “%s”', async (design) => {
    mountBrandWall({ design });

    expect((await screen.findAllByText('Oskelund')).length).toBeGreaterThan(0);
  });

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

  function mountBrandWall({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ShowcasesSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideShowcasesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(BrandWallWidget);
  }

  function mountSettings(options: Partial<BrandWallOptions>) {
    const optionsChange = vi.fn<(options: Partial<BrandWallOptions>) => void>();
    TestBed.createComponent(BrandWallSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
