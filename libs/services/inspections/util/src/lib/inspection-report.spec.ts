import {
  Finding,
  fairPrice,
  repairCosts,
  sortFindings,
} from './inspection-report';

const finding = (id: string, urgency: Finding['urgency'], cost: number) => ({
  id,
  urgency,
  cost,
  title: id,
  text: '',
  at: { x: 0, y: 0 },
});
const findings = [
  finding('scratch', 'watch', 40),
  finding('tyres', 'soon', 300),
  finding('lamp', 'now', 60),
  finding('brakes', 'now', 450),
];

describe(repairCosts, () => {
  it('counts what has to be done, not what to keep an eye on', () => {
    expect(repairCosts({ findings })).toEqual({ now: 510, soon: 300 });
  });
});

describe(fairPrice, () => {
  it('takes off what comes first, and half of what comes later', () => {
    // 9,000 − 510 − 150.
    expect(fairPrice(9000, { now: 510, soon: 300 })).toBe(8340);
  });

  it('stops at half the price', () => {
    expect(fairPrice(900, { now: 800, soon: 0 })).toBe(450);
  });
});

describe(sortFindings, () => {
  it('starts with what is urgent and expensive', () => {
    expect(sortFindings(findings).map(({ id }) => id)).toEqual([
      'brakes',
      'lamp',
      'tyres',
      'scratch',
    ]);
  });
});
