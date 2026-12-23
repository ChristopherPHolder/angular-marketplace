import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  CasesSeed,
  provideCasesFakes,
} from '@marketplace/communication/cases/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { caseTitle } from '@marketplace/entities/case/model';
import {
  CaseRepositoryFake,
  caseMother,
} from '@marketplace/entities/case/testing';
import { CaseStatusWidget } from '../case-status-widget/case-status-widget';

const supportCase = caseMother.build({ id: 'demo:1', status: 'open' });

describe(CaseStatusWidget, () => {
  it('says how far it is', async () => {
    mountCaseStatus();

    const way = within(await screen.findByRole('list', { name: 'Progress' }));
    const now = way.getByRole('listitem', { current: 'step' });
    expect(now.textContent).toContain('In progress');
  });

  it('says what happens next', async () => {
    mountCaseStatus();

    expect(await screen.findByText('We are on it.')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountCaseStatus({ seed: { cases: [] } });

    const words = await screen.findByText('You have no open case');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCaseStatus({ seed: { cases: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('You have no open case');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCaseStatus({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountCaseStatus();

    expect(
      (await screen.findAllByText(caseTitle(supportCase))).length,
    ).toBeGreaterThan(0);
  });

  function mountCaseStatus({
    seed = { cases: [supportCase] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CasesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCasesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(CaseRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CaseStatusWidget);
    return repository;
  }
});
