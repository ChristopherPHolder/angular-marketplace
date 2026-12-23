import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { CompanyRepositoryFake } from '@marketplace/entities/company/testing';
import { provideDealersFakes } from '@marketplace/wholesale/dealers/testing';
import { AppointADealerPage } from '../appoint-a-dealer-page/appoint-a-dealer-page';

describe(AppointADealerPage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({ Name: 'Harbour', City: 'Harbour', Industry: 'Health' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Appoint them' }),
    );

    expect(
      await screen.findByText('They are a dealer now. Set their terms next.'),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(CompanyRepositoryFake).getCompanies()).toHaveLength(
      1,
    );
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Appoint them' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(TestBed.inject(CompanyRepositoryFake).getCompanies()).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(CompanyRepositoryFake).refuse(503);
    await fillInForm({ Name: 'Harbour', City: 'Harbour', Industry: 'Health' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Appoint them' }),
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
        provideDealersFakes({ companies: [] }),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(AppointADealerPage);
  }
});
