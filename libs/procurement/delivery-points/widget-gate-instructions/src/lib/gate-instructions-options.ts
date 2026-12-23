/** One line in the studio. */
export interface GateInstructionsTopic {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface GateInstructionsOptions {
  readonly title: string;
  readonly topics: readonly GateInstructionsTopic[];
}

export const GATE_INSTRUCTIONS_DEFAULTS: GateInstructionsOptions = {
  title: 'At the gate',
  topics: [
    {
      title: 'Opening hours',
      text: 'Goods are taken in from 7 to 15 on working days.',
    },
    {
      title: 'Where to report',
      text: 'Ring at gate two and name the order number.',
    },
    {
      title: 'Heavy loads',
      text: 'Announce pallets a day ahead.',
    },
  ],
};

/** Fills the gaps. */
export function readGateInstructionsOptions(
  options: Partial<GateInstructionsOptions> = {},
): GateInstructionsOptions {
  return { ...GATE_INSTRUCTIONS_DEFAULTS, ...options };
}
