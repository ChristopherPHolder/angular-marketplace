import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideRemoteHelpFakes } from '@marketplace/field-service/remote-help/testing';
import { SendSetupInstructionsPage } from '../send-setup-instructions-page/send-setup-instructions-page';

describe(SendSetupInstructionsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Recipient: 'ada@harbour.example',
      'Product to set up': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send them' }),
    );

    expect(
      await screen.findByText('The instructions are on their way.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'field-service/remote-help/send-setup-instructions' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send them' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      Recipient: 'ada@harbour.example',
      'Product to set up': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send them' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideRemoteHelpFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SendSetupInstructionsPage);
    return api;
  }
});
