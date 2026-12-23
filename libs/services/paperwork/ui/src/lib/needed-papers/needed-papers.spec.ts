import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ChosenPaper, NeededPapers } from './needed-papers';

const NEEDS = ['Your identity card', 'The sales contract'];
const HANDED_IN = [
  { paper: 'Your identity card', file: 'card.pdf', day: '2026-03-06' },
];

describe(NeededPapers, () => {
  it('says what is there, and what is still needed', async () => {
    mountPapers(false);

    expect(await screen.findByText(/card\.pdf, Mar 6, 2026/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.getByText('Signed by both of you')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByLabelText(/Hand in/)).toBeNull();
  });

  it('hands in a file for one of them', async () => {
    const chosen = mountPapers(true);

    await userEvent.upload(
      await screen.findByLabelText(/Hand in\s+The sales contract/),
      new File(['x'], 'contract.pdf', { type: 'application/pdf' }),
    );

    expect(chosen.map(({ paper, file }) => [paper, file.name])).toEqual([
      ['The sales contract', 'contract.pdf'],
    ]);
  });

  function mountPapers(canHandIn: boolean): ChosenPaper[] {
    const chosen: ChosenPaper[] = [];
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels', language: 'en' })],
    });
    TestBed.createComponent(NeededPapers, {
      bindings: [
        inputBinding('needs', () => NEEDS),
        inputBinding('handedIn', () => HANDED_IN),
        inputBinding('canHandIn', () => canHandIn),
        outputBinding<ChosenPaper>('chosen', (one) => chosen.push(one)),
      ],
    });
    return chosen;
  }
});
