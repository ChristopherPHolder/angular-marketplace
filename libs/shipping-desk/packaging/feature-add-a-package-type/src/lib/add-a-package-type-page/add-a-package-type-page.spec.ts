import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { providePackagingFakes } from '@marketplace/shipping-desk/packaging/testing';
import { AddAPackageTypePage } from '../add-a-package-type-page/add-a-package-type-page';

describe(AddAPackageTypePage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Package' });
    await fillInForm({ Name: 'Harbour', Kind: 'Box' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Size' });
    await fillInForm({
      'Length in centimetres': 5,
      'Width in centimetres': 5,
      'Height in centimetres': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add it' }),
    );

    expect(
      await screen.findByText('Packers can choose it now.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'shipping-desk/packaging/add-a-package-type' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'Package' });
    await fillInForm({ Name: 'Harbour', Kind: 'Box' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Size' });
    await fillInForm({
      'Length in centimetres': 5,
      'Width in centimetres': 5,
      'Height in centimetres': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Package' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Package' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Package' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Package' });
    await fillInForm({ Name: 'Harbour', Kind: 'Box' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Size' });
    await fillInForm({
      'Length in centimetres': 5,
      'Width in centimetres': 5,
      'Height in centimetres': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add it' }),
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
        providePackagingFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AddAPackageTypePage);
    return api;
  }
});
