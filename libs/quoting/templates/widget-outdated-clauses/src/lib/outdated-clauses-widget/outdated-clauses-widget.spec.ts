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
  TemplatesSeed,
  provideTemplatesFakes,
} from '@marketplace/quoting/templates/testing';
import { OutdatedClausesWidget } from '../outdated-clauses-widget/outdated-clauses-widget';

describe(OutdatedClausesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountOutdatedClauses({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(documentMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountOutdatedClauses({ label: 'In a tab' });

    await screen.findAllByText(documentMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Templates to review' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountOutdatedClauses({
      seed: { documents: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No template is out of date');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOutdatedClauses({ seed: { documents: [] } });

    const words = await screen.findByText('No template is out of date');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOutdatedClauses({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOutdatedClauses();

    expect(
      (await screen.findAllByText(documentMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountOutdatedClauses({
    seed = {
      documents: documentMother.list(4, {
        status: 'final',
        updatedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TemplatesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTemplatesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(DocumentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OutdatedClausesWidget);
    return repository;
  }
});
