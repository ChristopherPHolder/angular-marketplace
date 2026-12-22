/** A part of a company, or a group of people who decide something. */
export interface Unit {
  readonly name: string;
  readonly lead?: string;
  /** What it decides. */
  readonly decides: string;
  /** The name of the one it answers to. Without it, it stands at the top. */
  readonly under?: string;
}

export interface UnitNode extends Unit {
  readonly below: readonly UnitNode[];
}

/**
 * Puts everything below what it answers to. Whoever answers to somebody unknown,
 * or in a circle to itself, stands at the top, so nobody disappears.
 */
export function chartOf(units: readonly Unit[]): readonly UnitNode[] {
  const byName = new Map(units.map((unit) => [unit.name, unit]));

  const isAtTheTop = (unit: Unit): boolean => {
    const above = unit.under ? byName.get(unit.under) : undefined;
    return !above || leadsBackTo(unit, above);
  };
  const leadsBackTo = (unit: Unit, above: Unit): boolean => {
    const seen = new Set<Unit>();
    let one: Unit | undefined = above;
    while (one && !seen.has(one)) {
      if (one === unit) return true;
      seen.add(one);
      one = one.under ? byName.get(one.under) : undefined;
    }
    return false;
  };
  const nodeOf = (unit: Unit): UnitNode => ({
    ...unit,
    below: units
      .filter((one) => one.under === unit.name && !isAtTheTop(one))
      .map(nodeOf),
  });
  return units.filter(isAtTheTop).map(nodeOf);
}
