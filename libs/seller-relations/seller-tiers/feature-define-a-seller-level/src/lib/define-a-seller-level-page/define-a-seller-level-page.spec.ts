import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlanRepositoryFake } from '@marketplace/entities/plan/testing';
import { provideSellerTiersFakes } from '@marketplace/seller-relations/seller-tiers/testing';
import { DefineASellerLevelPage } from '../define-a-seller-level-page/define-a-seller-level-page';

describe(DefineASellerLevelPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'In a few words' });
    await fillInForm({ Name: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'The details' });
    await fillInForm({ Paid: 'Monthly', 'Free to try': 5, Price: 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the level' }),
    );

    expect(await screen.findByText('The level is saved.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(TestBed.inject(PlanRepositoryFake).getPlans()).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(TestBed.inject(PlanRepositoryFake).getPlans()).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'In a few words' });
    await fillInForm({ Name: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'The details' });
    await fillInForm({ Paid: 'Monthly', 'Free to try': 5, Price: 5 });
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
    TestBed.inject(PlanRepositoryFake).refuse(503);
    await screen.findByRole('heading', { name: 'In a few words' });
    await fillInForm({ Name: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'The details' });
    await fillInForm({ Paid: 'Monthly', 'Free to try': 5, Price: 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the level' }),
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
        provideSellerTiersFakes({ plans: [] }),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(DefineASellerLevelPage);
  }
});
