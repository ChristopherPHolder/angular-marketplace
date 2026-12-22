import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ConfigurationLayer } from '@marketplace/core/configuration/util';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { VoiceSearchStore } from '@marketplace/search/voice-search/data-access';
import { provideVoiceSearchFakes } from '@marketplace/search/voice-search/testing';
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
});
