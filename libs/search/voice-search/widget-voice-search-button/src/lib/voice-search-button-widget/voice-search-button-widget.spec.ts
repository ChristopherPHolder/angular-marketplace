import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ConfigurationLayer } from '@marketplace/core/configuration/util';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { VoiceSearchStore } from '@marketplace/search/voice-search/data-access';
import { provideVoiceSearchFakes } from '@marketplace/search/voice-search/testing';
import { VoiceSearchButtonOptions } from '../voice-search-button-options';
import { VoiceSearchButtonSettings } from '../voice-search-button-settings/voice-search-button-settings';
import { VoiceSearchButtonWidget } from '../voice-search-button-widget/voice-search-button-widget';

describe(VoiceSearchButtonWidget, () => {
  it('does it, and says so', async () => {
    mountVoiceSearchButton();

    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Say what you’re looking for',
      }),
    );

    expect(
      await screen.findByRole('button', { name: 'Here is what we found' }),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(Router).url).toContain('q=red%20lamp');
  });

  it('says what matters', async () => {
    mountVoiceSearchButton();

    expect(
      (
        await screen.findAllByRole('button', {
          name: 'Say what you’re looking for',
        })
      ).length,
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

  function mountVoiceSearchButton({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ConfigurationLayer } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideVoiceSearchFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
        provideApiClientFake(),
        {
          provide: VoiceSearchStore,
          useValue: {
            isSupported: () => true,
            listen: () => Promise.resolve('red lamp'),
          },
        },
      ],
    });
    TestBed.createComponent(VoiceSearchButtonWidget);
  }

  function mountSettings(options: Partial<VoiceSearchButtonOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<VoiceSearchButtonOptions>) => void>();
    TestBed.createComponent(VoiceSearchButtonSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
