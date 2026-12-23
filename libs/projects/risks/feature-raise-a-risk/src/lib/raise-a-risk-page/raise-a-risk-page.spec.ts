import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { CaseRepositoryFake } from '@marketplace/entities/case/testing';
import { provideRisksFakes } from '@marketplace/projects/risks/testing';
import { RaiseARiskPage } from '../raise-a-risk-page/raise-a-risk-page';

describe(RaiseARiskPage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({
      Subject: 'Harbour',
      'What it is about': 'Close to the water, if possible',
      Topic: 'Account',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Raise it' }),
    );

    expect(
      await screen.findByText('The risk is on the register.'),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(CaseRepositoryFake).getCases()).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Raise it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(TestBed.inject(CaseRepositoryFake).getCases()).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(CaseRepositoryFake).refuse(503);
    await fillInForm({
      Subject: 'Harbour',
      'What it is about': 'Close to the water, if possible',
      Topic: 'Account',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Raise it' }),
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
        provideRisksFakes({ cases: [] }),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(RaiseARiskPage);
  }
});
