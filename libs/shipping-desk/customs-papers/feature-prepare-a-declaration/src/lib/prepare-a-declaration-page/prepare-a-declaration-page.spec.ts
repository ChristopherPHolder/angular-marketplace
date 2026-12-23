import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCustomsPapersFakes } from '@marketplace/shipping-desk/customs-papers/testing';
import { PrepareADeclarationPage } from '../prepare-a-declaration-page/prepare-a-declaration-page';

describe(PrepareADeclarationPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Parcel' });
    await fillInForm({
      'Tracking number': 'Harbour',
      'Destination country': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Goods' });
    await fillInForm({
      'What is inside': 'Close to the water, if possible',
      Value: 5,
      Purpose: 'Sale',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Prepare it' }),
    );

    expect(
      await screen.findByText('The declaration is drafted for checking.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'shipping-desk/customs-papers/prepare-a-declaration' } },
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
    await screen.findByRole('heading', { name: 'Parcel' });
    await fillInForm({
      'Tracking number': 'Harbour',
      'Destination country': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Goods' });
    await fillInForm({
      'What is inside': 'Close to the water, if possible',
      Value: 5,
      Purpose: 'Sale',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Parcel' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Parcel' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Parcel' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Parcel' });
    await fillInForm({
      'Tracking number': 'Harbour',
      'Destination country': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Goods' });
    await fillInForm({
      'What is inside': 'Close to the water, if possible',
      Value: 5,
      Purpose: 'Sale',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Prepare it' }),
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
        provideCustomsPapersFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(PrepareADeclarationPage);
    return api;
  }
});
