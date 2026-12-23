import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  DocumentRepositoryFake,
  documentMother,
} from '@marketplace/entities/document/testing';
import {
  StatementsOfReasonsSeed,
  provideStatementsOfReasonsFakes,
} from '@marketplace/trust-safety/statements-of-reasons/testing';
import { UnsentStatementsWidget } from '../unsent-statements-widget/unsent-statements-widget';

describe(UnsentStatementsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountUnsentStatements({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(documentMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountUnsentStatements({ label: 'In a tab' });

    await screen.findAllByText(documentMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Unsent statements' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountUnsentStatements({
      seed: { documents: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every statement went out');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUnsentStatements({ seed: { documents: [] } });

    const words = await screen.findByText('Every statement went out');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUnsentStatements({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountUnsentStatements();

    expect(
      (await screen.findAllByText(documentMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountUnsentStatements({
    seed = {
      documents: documentMother.list(4, {
        status: 'draft',
        updatedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: StatementsOfReasonsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideStatementsOfReasonsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(DocumentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UnsentStatementsWidget);
    return repository;
  }
});
