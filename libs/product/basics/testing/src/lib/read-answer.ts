import { screen } from '@testing-library/dom';
import { wordsOf } from './words-of';

/** What a widget answers once somebody told it something, or nothing yet. */
export function readAnswer(): string {
  const answer = screen.queryByRole('status') ?? screen.queryByRole('alert');
  return answer ? wordsOf(answer) : '';
}
