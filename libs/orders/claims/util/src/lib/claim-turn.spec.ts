import { ClaimStatus } from '@marketplace/entities/claim/model';
import { turnOf } from './claim-turn';

const NOW = new Date('2026-03-09T12:00:00Z');
const TOMORROW = '2026-03-10T12:00:00Z';
const YESTERDAY = '2026-03-08T12:00:00Z';

describe(turnOf, () => {
  it('waits for the seller while they have time', () => {
    expect(turn('waiting-for-seller', TOMORROW)).toMatchObject({
      until: TOMORROW,
      canEscalate: false,
    });
  });

  it('lets somebody neutral decide once the seller is too late', () => {
    expect(turn('waiting-for-seller', YESTERDAY)).toMatchObject({
      tone: 'warning',
      canEscalate: true,
    });
  });

  it('asks the buyer, who can also hand it over', () => {
    expect(turn('waiting-for-buyer', TOMORROW)).toMatchObject({
      tone: 'warning',
      until: TOMORROW,
      canEscalate: true,
    });
  });

  it('is over once it is decided or taken back', () => {
    expect(turn('decided', TOMORROW).until).toBeUndefined();
    expect(turn('withdrawn', TOMORROW).text).toContain('You took it back');
  });

  const turn = (status: ClaimStatus, answerBy: string) =>
    turnOf({ status, answerBy }, NOW);
});
