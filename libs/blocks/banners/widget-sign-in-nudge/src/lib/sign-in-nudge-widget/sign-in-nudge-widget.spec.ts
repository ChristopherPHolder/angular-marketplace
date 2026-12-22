import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  BannersSeed,
  provideBannersFakes,
} from '@marketplace/blocks/banners/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { signIn } from '@marketplace/core/session/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { SignInNudgeOptions } from '../sign-in-nudge-options';
import { SignInNudgeSettings } from '../sign-in-nudge-settings/sign-in-nudge-settings';
import { SignInNudgeWidget } from '../sign-in-nudge-widget/sign-in-nudge-widget';

describe(SignInNudgeWidget, () => {
  it('leaves people alone who are signed in', async () => {
    mountSignInNudge();
    await screen.findByText('Keep what you like');

    signIn();

    await expect
      .poll(() => screen.queryByText('Keep what you like'))
      .toBeNull();
  });

  it.each(['inline', 'card', 'bar'])(
    'says what matters as “%s”',
    async (design) => {
      mountSignInNudge({ design });

      expect(
        (await screen.findAllByText('Keep what you like')).length,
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

  function mountSignInNudge({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: BannersSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBannersFakes(seed),
        provideRouter([]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(SignInNudgeWidget);
  }

  function mountSettings(options: Partial<SignInNudgeOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<SignInNudgeOptions>) => void>();
    TestBed.createComponent(SignInNudgeSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
