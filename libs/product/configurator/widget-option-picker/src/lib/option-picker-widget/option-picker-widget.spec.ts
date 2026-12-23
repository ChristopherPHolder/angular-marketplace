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
  ConfiguratorSeed,
  provideConfiguratorFakes,
} from '@marketplace/product/configurator/testing';
import { OptionPickerWidget } from '../option-picker-widget/option-picker-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    versions: [
      'Basic | What you need to get going',
      'Plus | With the larger battery and a case',
      'Complete | Everything, set up for you',
    ],
  },
});

describe(OptionPickerWidget, () => {
  it('marks the one somebody picks', async () => {
    mountOptionPicker({ design: 'tiles' });
    const other = await screen.findByRole('button', { name: /^Plus/ });
    expect(other.getAttribute('aria-pressed')).toBe('false');

    await userEvent.click(other);

    await expect.poll(() => other.getAttribute('aria-pressed')).toBe('true');
  });

  it('says about each what there is to say', async () => {
    mountOptionPicker({ design: 'list' });

    await userEvent.click(await screen.findByRole('radio', { name: /^Plus/ }));

    await expect
      .poll(() =>
        screen
          .getAllByRole('radio')
          .map(
            (one) =>
              one.getAttribute('aria-checked') ??
              String((one as HTMLInputElement).checked),
          )
          .filter((is) => is === 'true'),
      )
      .toHaveLength(1);
    expect(screen.getAllByRole('radio')).toHaveLength(3);
  });

  it('goes on with the choice', async () => {
    mountOptionPicker({ design: 'tiles' });

    await userEvent.click(await screen.findByRole('button', { name: /^Plus/ }));

    const next = screen.getByRole('link', { name: 'Go on with this version' });
    await expect
      .poll(() =>
        new URL(
          next.getAttribute('href') ?? '',
          'https://market.example',
        ).searchParams.get('choice'),
      )
      .toBe('Plus');
  });

  it('disappears when there is nothing to show', async () => {
    mountOptionPicker({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText('It comes in one version only');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOptionPicker({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('It comes in one version only');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountOptionPicker({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOptionPicker({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['list', 'tiles'])('says what matters as “%s”', async (design) => {
    mountOptionPicker({ design });

    expect(
      (await screen.findAllByText('Basic', { exact: false })).length,
    ).toBeGreaterThan(0);
  });

  function mountOptionPicker({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ConfiguratorSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideConfiguratorFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OptionPickerWidget);
    return repository;
  }
});
