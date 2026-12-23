import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { caseTitle } from '@marketplace/entities/case/model';
import {
  CaseRepositoryFake,
  caseMother,
} from '@marketplace/entities/case/testing';
import {
  EscalationsSeed,
  provideEscalationsFakes,
} from '@marketplace/helpdesk/escalations/testing';
import { ExecutiveCasesWidget } from '../executive-cases-widget/executive-cases-widget';

const supportCase = caseMother.build({ id: 'demo:1', status: 'open' });

describe(ExecutiveCasesWidget, () => {
  it('leads to all about it', async () => {
    mountExecutiveCases();

    const link = await screen.findByRole('link', {
      name: 'Open watched from the top',
    });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/helpdesk/escalations');
  });

  it('disappears when there is nothing to show', async () => {
    mountExecutiveCases({
      seed: { cases: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing needs the leadership');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountExecutiveCases({ seed: { cases: [] } });

    const words = await screen.findByText('Nothing needs the leadership');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountExecutiveCases({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountExecutiveCases();

    expect(
      (await screen.findAllByText(caseTitle(supportCase))).length,
    ).toBeGreaterThan(0);
  });

  function mountExecutiveCases({
    seed = { cases: [supportCase] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: EscalationsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideEscalationsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CaseRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ExecutiveCasesWidget);
    return repository;
  }
});
