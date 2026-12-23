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
  PlansSeed,
  providePlansFakes,
} from '@marketplace/product/plans/testing';
import { LicencePickerWidget } from '../licence-picker-widget/licence-picker-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    licences: [
      'Personal | For your own use, on two devices',
      'Small business | Up to ten people in one company',
      'Unlimited | Any number of people and projects',
    ],
  },
});

describe(LicencePickerWidget, () => {
  it('marks the one somebody picks', async () => {
    mountLicencePicker({ design: 'tiles' });
    const other = await screen.findByRole('button', {
      name: /^Small business/,
    });
    expect(other.getAttribute('aria-pressed')).toBe('false');

    await userEvent.click(other);

    await expect.poll(() => other.getAttribute('aria-pressed')).toBe('true');
  });

  it('says about each what there is to say', async () => {
    mountLicencePicker({ design: 'list' });

    await userEvent.click(
      await screen.findByRole('radio', { name: /^Small business/ }),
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

  it('goes on with the choice', async () => {
    mountLicencePicker({ design: 'tiles' });

    await userEvent.click(
      await screen.findByRole('button', { name: /^Small business/ }),
    );

    const next = screen.getByRole('link', { name: 'Buy this licence' });
    await expect
      .poll(() =>
        new URL(
          next.getAttribute('href') ?? '',
          'https://market.example',
        ).searchParams.get('choice'),
      )
      .toBe('Small business');
  });

  it('disappears when there is nothing to show', async () => {
    mountLicencePicker({
      seed: { listings: [{ ...listing, attributes: {} }] },
    });

    const words = await screen.findByText(
      'There is one licence for everything',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLicencePicker({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'There is one licence for everything',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountLicencePicker({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLicencePicker({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['list', 'tiles'])('says what matters as “%s”', async (design) => {
    mountLicencePicker({ design });

    expect(
      (await screen.findAllByText('Personal', { exact: false })).length,
    ).toBeGreaterThan(0);
  });

  function mountLicencePicker({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PlansSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        providePlansFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LicencePickerWidget);
    return repository;
  }
});
