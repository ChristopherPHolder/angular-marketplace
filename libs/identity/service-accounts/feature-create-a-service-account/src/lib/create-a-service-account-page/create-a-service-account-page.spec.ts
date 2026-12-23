import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { ApiKeyRepositoryFake } from '@marketplace/entities/api-key/testing';
import { provideServiceAccountsFakes } from '@marketplace/identity/service-accounts/testing';
import { CreateAServiceAccountPage } from '../create-a-service-account-page/create-a-service-account-page';

describe(CreateAServiceAccountPage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({
      Name: 'Harbour',
      For: 'Test data',
      'Most requests in a minute': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create it' }),
    );

    expect(
      await screen.findByText('The key is made. Store its secret now.'),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(ApiKeyRepositoryFake).getApiKeys()).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Create it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(TestBed.inject(ApiKeyRepositoryFake).getApiKeys()).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(ApiKeyRepositoryFake).refuse(503);
    await fillInForm({
      Name: 'Harbour',
      For: 'Test data',
      'Most requests in a minute': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create it' }),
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
        provideServiceAccountsFakes({ apiKeys: [] }),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(CreateAServiceAccountPage);
  }
});
