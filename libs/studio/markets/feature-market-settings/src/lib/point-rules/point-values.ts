import type { LoyaltyRules } from '@marketplace/core/configuration/util';
import type { FormValues } from '@marketplace/core/forms/util';

type Level = NonNullable<LoyaltyRules['levels']>[number];
type Reward = NonNullable<LoyaltyRules['rewards']>[number];

/** Perks are lines of one text in the form. */
export function toPointValues(rules: LoyaltyRules): FormValues {
  return {
    ...rules,
    levels: rules.levels?.map(({ perks, ...level }) => ({
      ...level,
      perks: perks.join('\n'),
    })),
    rewards: rules.rewards,
  };
}

/** The lowest level is for everybody, whatever number somebody wrote there. */
export function fromPointValues(values: FormValues): LoyaltyRules {
  const levels = groupsOf(values['levels'])
    .map(
      (level): Level => ({
        name: String(level['name']).trim(),
        from: wholeNumber(level['from']),
        perks: String(level['perks'] ?? '')
          .split('\n')
          .map((perk) => perk.trim())
          .filter(Boolean),
        ...(level['factor'] ? { factor: Number(level['factor']) } : {}),
      }),
    )
    .sort((one, other) => one.from - other.from)
    .map((level, index) => (index === 0 ? { ...level, from: 0 } : level));
  const rewards = groupsOf(values['rewards']).map((reward): Reward => {
    const name = String(reward['name']).trim();
    return {
      // Codes people got for it keep their reward when it gets another name.
      id: reward['id'] ? String(reward['id']) : toId(name),
      name,
      points: Math.max(wholeNumber(reward['points']), 1),
      kind: reward['kind'] as Reward['kind'],
      ...(reward['value'] ? { value: Number(reward['value']) } : {}),
    };
  });
  return {
    pointsPerUnit: Number(values['pointsPerUnit']) || 1,
    validMonths: wholeNumber(values['validMonths']) || 24,
    ...(levels.length ? { levels } : {}),
    rewards,
  };
}

const groupsOf = (value: unknown) =>
  Array.isArray(value) ? (value as readonly FormValues[]) : [];
const wholeNumber = (value: unknown) =>
  Math.max(Math.round(Number(value)) || 0, 0);
/** `A mug of ours` → `a-mug-of-ours` */
const toId = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'reward';
