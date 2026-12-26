import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { providePlansFakes } from '@marketplace/product/plans/testing';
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

  it.each(['list', 'tiles'])('says what matters as “%s”', async (design) => {
    mountLicencePicker({ design });

    expect(
      (await screen.findAllByText('Personal', { exact: false })).length,
    ).toBeGreaterThan(0);
  });

  function mountLicencePicker(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        providePlansFakes({ listings: [listing] }),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(LicencePickerWidget);
  }
});
