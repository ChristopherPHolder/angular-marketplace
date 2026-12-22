import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  LandingSeed,
  provideLandingFakes,
} from '@marketplace/discovery/landing/testing';
import { BannerOptions } from '../banner-options';
import { BannerSettings } from '../banner-settings/banner-settings';
import { BannerWidget } from '../banner-widget/banner-widget';

describe(BannerWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountBanner({ design: 'corner' });

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect.poll(() => screen.queryByRole('status')).toBeNull();
  });

  it('leads on', async () => {
    mountBanner({ design: 'card' });

    const link = await screen.findByRole('link', { name: 'Start selling' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/selling/editor/create-a-listing');
  });

  it.each(['full', 'compact', 'bar', 'card', 'corner'])(
    'says what matters as “%s”',
    async (design) => {
      mountBanner({ design });

      expect(
        (
          await screen.findAllByText(
            'List what you don’t need any more. Selling is free until the end of April.',
            { exact: false },
          )
        ).length,
      ).toBeGreaterThan(0);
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

  function mountBanner({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: LandingSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideLandingFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(BannerWidget);
  }

  function mountSettings(options: Partial<BannerOptions>) {
    const optionsChange = vi.fn<(options: Partial<BannerOptions>) => void>();
    TestBed.createComponent(BannerSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
