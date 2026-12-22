import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { RichTextOptions } from '../rich-text-options';
import { RichTextSettings } from '../rich-text-settings/rich-text-settings';
import { RichTextWidget } from '../rich-text-widget/rich-text-widget';

describe(RichTextWidget, () => {
  it('says what matters', async () => {
    mountRichText();

    expect(
      (await screen.findAllByText('Look at all the pictures')).length,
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

  function mountRichText(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(RichTextWidget);
  }

  function mountSettings(options: Partial<RichTextOptions>) {
    const optionsChange = vi.fn<(options: Partial<RichTextOptions>) => void>();
    TestBed.createComponent(RichTextSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
