import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { ClientRepositoryFake } from '@marketplace/entities/client/testing';
import { provideClientsFakes } from '@marketplace/platform/clients/testing';
import { SetUpAClientPage } from '../set-up-a-client-page/set-up-a-client-page';

describe(SetUpAClientPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'In a few words' });
    await fillInForm({
      Name: 'Harbour',
      Contact: 'Harbour',
      Email: 'ada@harbour.example',
      Country: 'Harbour',
      Package: 'Starter',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Money and dates' });
    await fillInForm({ 'Monthly fee': 5, Renews: '2026-04-02' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the client' }),
    );

    expect(
      await screen.findByText(
        'Created. They get an e-mail to choose a password.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(ClientRepositoryFake).getClients()).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(TestBed.inject(ClientRepositoryFake).getClients()).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'In a few words' });
    await fillInForm({
      Name: 'Harbour',
      Contact: 'Harbour',
      Email: 'ada@harbour.example',
      Country: 'Harbour',
      Package: 'Starter',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Money and dates' });
    await fillInForm({ 'Monthly fee': 5, Renews: '2026-04-02' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change In a few words' }),
    );

    await expect
      .poll(() =>
        screen.queryByRole('button', { name: 'Change In a few words' }),
      )
      .toBeNull();
    expect(
      screen.getByRole('heading', { name: 'In a few words' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(ClientRepositoryFake).refuse(503);
    await screen.findByRole('heading', { name: 'In a few words' });
    await fillInForm({
      Name: 'Harbour',
      Contact: 'Harbour',
      Email: 'ada@harbour.example',
      Country: 'Harbour',
      Package: 'Starter',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Money and dates' });
    await fillInForm({ 'Monthly fee': 5, Renews: '2026-04-02' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the client' }),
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
        provideClientsFakes({ clients: [] }),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(SetUpAClientPage);
  }
});
