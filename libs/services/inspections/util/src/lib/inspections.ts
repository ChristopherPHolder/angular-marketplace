/** One way to have something looked at. */
export interface InspectionPlan {
  readonly id: string;
  readonly name: string;
  /** Who it is for, in one sentence. */
  readonly text: string;
  readonly price: number;
  readonly minutes: number;
  readonly includes: readonly string[];
}

/** From a short look to everything. Made up, like everything that costs something in this demo. */
export const INSPECTION_PLANS: readonly [InspectionPlan, ...InspectionPlan[]] =
  [
    {
      id: 'look',
      name: 'A good look',
      text: 'When it is close, but you can’t go yourself',
      price: 79,
      minutes: 30,
      includes: ['Forty pictures', 'A video call from there'],
    },
    {
      id: 'check',
      name: 'The full check',
      text: 'Before you pay for something large',
      price: 189,
      minutes: 90,
      includes: [
        'Forty pictures',
        'A video call from there',
        'Everything measured and tried out',
        'A report with what repairs would cost',
      ],
    },
    {
      id: 'check-and-papers',
      name: 'With all the papers',
      text: 'When it has had more than one owner',
      price: 259,
      minutes: 120,
      includes: [
        'Forty pictures',
        'A video call from there',
        'Everything measured and tried out',
        'A report with what repairs would cost',
        'Papers and numbers compared',
      ],
    },
  ];

/** The one from an address, which people can change. The first one otherwise. */
export function inspectionPlan(id: string | undefined): InspectionPlan {
  return INSPECTION_PLANS.find((plan) => plan.id === id) ?? INSPECTION_PLANS[0];
}

/** From when to when the inspector is there, as a booking keeps it. */
export function inspectionTimes(
  { minutes }: InspectionPlan,
  start: Date,
): { readonly startsAt: string; readonly endsAt: string } {
  return {
    startsAt: start.toISOString(),
    endsAt: new Date(start.getTime() + minutes * 60_000).toISOString(),
  };
}
