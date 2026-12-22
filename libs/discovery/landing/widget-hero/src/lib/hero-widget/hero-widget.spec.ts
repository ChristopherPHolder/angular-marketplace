import { Location } from '@angular/common';
import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { Session } from '@marketplace/core/session/util';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  LandingSeed,
  provideLandingFakes,
} from '@marketplace/discovery/landing/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { HeroOptions } from '../hero-options';
import { HeroSettings } from '../hero-settings/hero-settings';
import { HeroWidget } from '../hero-widget/hero-widget';

describe(HeroWidget, () => {
  it('goes to the results with what somebody typed', async () => {
    mountHero();

    await userEvent.type(
      await screen.findByRole('searchbox'),
      'road bike{Enter}',
    );

    await expect
      .poll(() => TestBed.inject(Location).path())
      .toBe('/wheels/search/results/results?q=road%20bike');
  });

  it('greets people by their first name', async () => {
    mountHero({ design: 'personal' });

    TestBed.inject(Session).use({
      id: 'demo:1',
      name: 'Mara Lindqvist',
      permissions: [],
    });

    expect(
      await screen.findByRole('heading', { name: 'Good to see you, Mara' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it.each(['product', 'personal'])(
    'leads to the newest thing as “%s”',
    async (design) => {
      mountHero({ design });

      const link = await screen.findByRole('link', { name: /Blue tandem/ });
      await expect
        .poll(() => link.getAttribute('href'))
        .toBe('/wheels/listing/details/demo:7');
    },
  );

  it.each(['search-first', 'image', 'video', 'product', 'personal'])(
    'says what matters as “%s”',
    async (design) => {
      mountHero({ design });

      expect(
        (await screen.findAllByText(/New and used, from people nearby/)).length,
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

  function mountHero({
    seed = {
      listings: [listingMother.build({ id: 'demo:7', title: 'Blue tandem' })],
    },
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
    TestBed.createComponent(HeroWidget);
  }

  function mountSettings(options: Partial<HeroOptions>) {
    const optionsChange = vi.fn<(options: Partial<HeroOptions>) => void>();
    TestBed.createComponent(HeroSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
