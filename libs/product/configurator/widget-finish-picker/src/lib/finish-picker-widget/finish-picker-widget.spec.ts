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
import { FinishPickerWidget } from '../finish-picker-widget/finish-picker-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    finishes: [
      'Oiled oak | Warm, and easy to refresh',
      'Black stain | The grain stays visible',
      'White lacquer | Wipes clean, hides the grain',
    ],
  },
});

describe(FinishPickerWidget, () => {
  it('marks the one somebody picks', async () => {
    mountFinishPicker({ design: 'tiles' });
    const other = await screen.findByRole('button', { name: /^Black stain/ });
    expect(other.getAttribute('aria-pressed')).toBe('false');

    await userEvent.click(other);

    await expect.poll(() => other.getAttribute('aria-pressed')).toBe('true');
  });

  it('says about each what there is to say', async () => {
    mountFinishPicker({ design: 'list' });

    await userEvent.click(
      await screen.findByRole('radio', { name: /^Black stain/ }),
    );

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

  it('disappears when there is nothing to show', async () => {
    mountFinishPicker({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText('There is only the finish you see');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountFinishPicker({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('There is only the finish you see');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountFinishPicker({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountFinishPicker({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['list', 'tiles'])('says what matters as “%s”', async (design) => {
    mountFinishPicker({ design });

    expect(
      (await screen.findAllByText('Oiled oak', { exact: false })).length,
    ).toBeGreaterThan(0);
  });

  function mountFinishPicker({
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
    TestBed.createComponent(FinishPickerWidget);
    return repository;
  }
});
