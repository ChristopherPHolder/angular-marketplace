import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideAccessFakes } from '@marketplace/account/access/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { SignInPromptWidget } from '../sign-in-prompt-widget/sign-in-prompt-widget';

describe(SignInPromptWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountSignInPrompt();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText(
          'Your favourites, your orders and your messages wait for you.',
          { exact: false },
        ),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountSignInPrompt();

    const link = await screen.findByRole('link', { name: 'Sign in' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/account/access');
  });

  it('says what matters', async () => {
    mountSignInPrompt();

    expect(
      (
        await screen.findAllByText(
          'Your favourites, your orders and your messages wait for you.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountSignInPrompt(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideAccessFakes(),
      ],
    });
    TestBed.createComponent(SignInPromptWidget);
  }
});
