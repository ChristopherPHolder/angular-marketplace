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
  StandingInstructionsSeed,
  provideStandingInstructionsFakes,
} from '@marketplace/organization/standing-instructions/testing';
import { ActiveInstructionsWidget } from '../active-instructions-widget/active-instructions-widget';

describe(ActiveInstructionsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountActiveInstructions({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(documentMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountActiveInstructions({ label: 'In a tab' });

    await screen.findAllByText(documentMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Instructions in force' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountActiveInstructions({
      seed: { documents: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No instruction is in force');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountActiveInstructions({ seed: { documents: [] } });

    const words = await screen.findByText('No instruction is in force');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountActiveInstructions({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountActiveInstructions();

    expect(
      (await screen.findAllByText(documentMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountActiveInstructions({
    seed = {
      documents: documentMother.list(4, {
        status: 'final',
        updatedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: StandingInstructionsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideStandingInstructionsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(DocumentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ActiveInstructionsWidget);
    return repository;
  }
});
