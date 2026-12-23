import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideBrandRegistryFakes } from '@marketplace/catalog-ops/brand-registry/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { RegisterABrandPage } from '../register-a-brand-page/register-a-brand-page';

describe(RegisterABrandPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Brand name': 'Harbour',
      'Trademark number': 'Harbour',
      'Country of registration': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Register it' }),
    );

    expect(
      await screen.findByText('Your claim is being checked.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'catalog-ops/brand-registry/register-a-brand' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Register it' }),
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
      'Brand name': 'Harbour',
      'Trademark number': 'Harbour',
      'Country of registration': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Register it' }),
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
        provideBrandRegistryFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RegisterABrandPage);
    return api;
  }
});
