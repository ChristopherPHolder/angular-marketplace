import { Device, SecondStep } from '@marketplace/core/authentication/util';

/** Something that makes an account safer. */
export type SafetyTopic = 'second-step' | 'recovery-codes' | 'devices';

export interface SafetyPoint {
  readonly topic: SafetyTopic;
  readonly isFine: boolean;
  /** How many codes are left, or devices are forgotten. */
  readonly count: number;
}

/** With fewer recovery codes than this, it's time for new ones. */
const FEW_CODES = 3;
const FORGOTTEN_AFTER_DAYS = 30;
const DAY = 24 * 60 * 60 * 1000;

/** What somebody did for the safety of their account, and what is left to do. */
export function checkSafety(
  secondStep: SecondStep,
  devices: readonly Device[],
  now: number,
): readonly SafetyPoint[] {
  const forgotten = devices.filter((device) => isForgotten(device, now)).length;
  return [
    { topic: 'second-step', isFine: secondStep.isOn, count: 0 },
    // Without a second step nobody needs any.
    ...(secondStep.isOn
      ? [
          {
            topic: 'recovery-codes' as const,
            isFine: secondStep.codesLeft >= FEW_CODES,
            count: secondStep.codesLeft,
          },
        ]
      : []),
    { topic: 'devices', isFine: forgotten === 0, count: forgotten },
  ];
}

/** Still signed in where nobody was for a long time, such as an old phone. */
export function isForgotten(
  { isThisOne, lastSeenAt }: Device,
  now: number,
): boolean {
  return (
    !isThisOne && now - Date.parse(lastSeenAt) > FORGOTTEN_AFTER_DAYS * DAY
  );
}
