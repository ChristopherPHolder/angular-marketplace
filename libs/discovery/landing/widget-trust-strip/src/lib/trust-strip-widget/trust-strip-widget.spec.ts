import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { TrustStripOptions } from '../trust-strip-options';
import { TrustStripSettings } from '../trust-strip-settings/trust-strip-settings';
import { TrustStripWidget } from '../trust-strip-widget/trust-strip-widget';

describe(TrustStripWidget, () => {
  it('opens what somebody wants to read', async () => {
    mountTrustStrip({ design: 'accordion' });
    const heading = await screen.findByText('Thirty days to return');
    expect(heading.closest('details')?.open).toBe(false);

    await userEvent.click(heading);

    await expect.poll(() => heading.closest('details')?.open).toBe(true);
  });

  it('has a heading for each text', async () => {
    mountTrustStrip({ design: 'boxes' });

    expect(
      await screen.findByRole('heading', {
        name: 'Thirty days to return',
        level: 3,
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByText('Send it back when it isn’t what you expected.'),
    ).toBeInstanceOf(HTMLElement);
  });

  it.each(['accordion', 'boxes'])(
    'says what matters as “%s”',
    async (design) => {
      mountTrustStrip({ design });

      expect(
        (await screen.findAllByText('Your money is safe')).length,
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

  function mountTrustStrip(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(TrustStripWidget);
  }

  function mountSettings(options: Partial<TrustStripOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<TrustStripOptions>) => void>();
    TestBed.createComponent(TrustStripSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
