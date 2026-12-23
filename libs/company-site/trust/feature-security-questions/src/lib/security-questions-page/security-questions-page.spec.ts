import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideTrustFakes } from '@marketplace/company-site/trust/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { SecurityQuestionsRow } from '../read-security-questions';
import { SecurityQuestionsPage } from '../security-questions-page/security-questions-page';

describe(SecurityQuestionsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Where is the data kept?' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Is it encrypted?' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Where is the data kept?' });

    await userEvent.type(screen.getByRole('searchbox'), 'Is it encrypted?');

    await expect
      .poll(() =>
        screen.queryByRole('rowheader', { name: 'Where is the data kept?' }),
      )
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Is it encrypted?' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says so when there is nothing', async () => {
    openPage([]);

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  const PATH = 'markets/wheels/settings/company-site/trust/security-questions';
  const ROWS: readonly SecurityQuestionsRow[] = [
    {
      id: 'row-1',
      question: 'Where is the data kept?',
      shortAnswer: 'In the European Union',
    },
    {
      id: 'row-2',
      question: 'Is it encrypted?',
      shortAnswer: 'On the way and at rest',
    },
    {
      id: 'row-3',
      question: 'Who can see it?',
      shortAnswer: 'Only those who need it, and every look is noted',
    },
    {
      id: 'row-4',
      question: 'How long is it kept?',
      shortAnswer: 'As long as the law asks, then deleted',
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideTrustFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(SecurityQuestionsPage);
    return api;
  }
});
