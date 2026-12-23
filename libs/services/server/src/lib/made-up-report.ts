import type { Booking } from '@marketplace/entities/booking/model';
import type { Listing } from '@marketplace/entities/listing/model';
import { kindOfThing } from '@marketplace/services/insurance/util';
import {
  CheckedPart,
  Finding,
  InspectionReport,
  Outline,
} from '@marketplace/services/inspections/util';

type KnownFinding = Omit<Finding, 'id' | 'cost'> & {
  /** In percent of what the thing costs. */
  readonly share: number;
};

const PARTS: Readonly<Record<Outline, readonly string[]>> = {
  vehicle: ['Engine', 'Brakes', 'Tyres', 'Body', 'Electrics', 'Seats'],
  home: ['Roof', 'Walls', 'Windows', 'Heating', 'Water', 'Electrics'],
  item: ['Surface', 'Moving parts', 'Joints', 'What comes with it'],
};

const FINDINGS: Readonly<Record<Outline, readonly KnownFinding[]>> = {
  vehicle: [
    {
      title: 'Worn brake pads',
      text: 'They still brake, but only for a few weeks.',
      urgency: 'now',
      at: { x: 76, y: 74 },
      share: 2,
    },
    {
      title: 'Oil below the engine',
      text: 'A seal lets a few drops through. It gets more with time.',
      urgency: 'soon',
      at: { x: 80, y: 48 },
      share: 3,
    },
    {
      title: 'Tyres with little profile',
      text: 'Enough for the summer, not for the winter.',
      urgency: 'soon',
      at: { x: 24, y: 76 },
      share: 2.5,
    },
    {
      title: 'A scratch in the paint',
      text: 'As long as a hand, without rust.',
      urgency: 'watch',
      at: { x: 48, y: 50 },
      share: 0.5,
    },
    {
      title: 'A small chip in the windscreen',
      text: 'Outside the driver’s view.',
      urgency: 'watch',
      at: { x: 62, y: 28 },
      share: 0.4,
    },
  ],
  home: [
    {
      title: 'Damp below a window',
      text: 'Water comes in when the wind stands on it.',
      urgency: 'now',
      at: { x: 24, y: 62 },
      share: 0.6,
    },
    {
      title: 'An old boiler',
      text: 'It works, and will need a successor within a year or two.',
      urgency: 'soon',
      at: { x: 72, y: 84 },
      share: 2,
    },
    {
      title: 'Two loose tiles on the roof',
      text: 'Nothing comes through yet.',
      urgency: 'soon',
      at: { x: 58, y: 22 },
      share: 0.2,
    },
    {
      title: 'A thin crack in the plaster',
      text: 'It has been the same for years.',
      urgency: 'watch',
      at: { x: 44, y: 54 },
      share: 0.1,
    },
  ],
  item: [
    {
      title: 'A joint that gives way',
      text: 'It holds, but it moves. Glue is enough.',
      urgency: 'now',
      at: { x: 30, y: 66 },
      share: 4,
    },
    {
      title: 'A part that isn’t the first one',
      text: 'Somebody replaced it, and did it well.',
      urgency: 'watch',
      at: { x: 68, y: 40 },
      share: 1,
    },
    {
      title: 'Marks of use',
      text: 'What you would expect at this age.',
      urgency: 'watch',
      at: { x: 48, y: 30 },
      share: 0.5,
    },
  ],
};

const OUTLINES = {
  vehicle: 'vehicle',
  home: 'home',
  device: 'item',
  valuable: 'item',
} as const;

/** The same report every time somebody opens it. */
export function madeUpReport(
  booking: Booking,
  listing: Listing | undefined,
): InspectionReport {
  const worth = listing?.price.amount ?? 1000;
  const outline = OUTLINES[kindOfThing(listing?.attributes ?? {}, worth)];
  const seed = seedOf(booking.id);
  const findings = FINDINGS[outline]
    .filter((_, index) => (seed + index) % 3 !== 0)
    .map(({ share, ...finding }, index) => ({
      ...finding,
      id: String(index + 1),
      cost: Math.max(20, Math.round((worth * share) / 1000) * 10),
    }));
  const isUrgent = findings.some(({ urgency }) => urgency === 'now');
  return {
    inspector: 'Tarnwick Institute',
    inspectedAt: booking.endsAt,
    outline,
    summary: isUrgent
      ? 'It is worth its price once somebody repairs what comes first. Talk to the seller about that.'
      : 'It is in the shape one hopes for at its age. Nothing keeps you from buying it.',
    parts: PARTS[outline].map(
      (label, index): CheckedPart => ({
        label,
        grade: ([5, 4, 3, 4, 5] as const)[(seed + index) % 5],
      }),
    ),
    findings,
  };
}

function seedOf(id: string): number {
  return Array.from(id).reduce(
    (sum, letter) => (sum * 31 + letter.charCodeAt(0)) % 9973,
    7,
  );
}
