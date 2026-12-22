import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { VisibilityTipsOptions } from '../visibility-tips-options';
import { VisibilityTipsSettings } from '../visibility-tips-settings/visibility-tips-settings';
import { VisibilityTipsWidget } from '../visibility-tips-widget/visibility-tips-widget';

describe(VisibilityTipsWidget, () => {
  it('opens what somebody wants to read', async () => {
    mountVisibilityTips();
    const heading = await screen.findByText('Say what it is first');
    expect(heading.closest('details')?.open).toBe(false);

    await userEvent.click(heading);

    await expect.poll(() => heading.closest('details')?.open).toBe(true);
  });

  it('says what matters', async () => {
    mountVisibilityTips();

    expect(
      (await screen.findAllByText('Show it from every side')).length,
    ).toBeGreaterThan(0);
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

  function mountVisibilityTips(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(VisibilityTipsWidget);
  }

  function mountSettings(options: Partial<VisibilityTipsOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<VisibilityTipsOptions>) => void>();
    TestBed.createComponent(VisibilityTipsSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
