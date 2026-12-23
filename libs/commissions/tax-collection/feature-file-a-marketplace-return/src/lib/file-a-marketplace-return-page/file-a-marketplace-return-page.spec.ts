import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideTaxCollectionFakes } from '@marketplace/commissions/tax-collection/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { FileAMarketplaceReturnPage } from '../file-a-marketplace-return-page/file-a-marketplace-return-page';

describe(FileAMarketplaceReturnPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Return' });
    await fillInForm({ Country: 'Austria', Period: 'Last month' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Filing' });
    await fillInForm({
      'Amount declared in euro': 5,
      'Filing reference': 'Harbour',
      'Filed on': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'File the return' }),
    );

    expect(
      await screen.findByText('The return is recorded as filed.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'commissions/tax-collection/file-a-marketplace-return' },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect(
      (await screen.findAllByText('Choose an option')).length,
    ).toBeGreaterThan(0);
    expect(api.writes).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'Return' });
    await fillInForm({ Country: 'Austria', Period: 'Last month' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Filing' });
    await fillInForm({
      'Amount declared in euro': 5,
      'Filing reference': 'Harbour',
      'Filed on': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Return' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Return' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Return' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Return' });
    await fillInForm({ Country: 'Austria', Period: 'Last month' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Filing' });
    await fillInForm({
      'Amount declared in euro': 5,
      'Filing reference': 'Harbour',
      'Filed on': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'File the return' }),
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
        provideTaxCollectionFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(FileAMarketplaceReturnPage);
    return api;
  }
});
