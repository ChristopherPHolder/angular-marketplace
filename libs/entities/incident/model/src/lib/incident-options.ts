/** One of a few answers. The label is in English, for the `text` pipe. */
export interface IncidentOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type IncidentStatus = 'open' | 'working' | 'resolved';

/** In the order things usually go. */
export const INCIDENT_STATUSES: readonly IncidentOption<IncidentStatus>[] = [
  { value: 'open', label: 'Open', tone: 'danger' },
  { value: 'working', label: 'Being worked on', tone: 'warning' },
  { value: 'resolved', label: 'Solved', tone: 'success' },
];

export type IncidentSeverity = 'minor' | 'major' | 'critical';

export const INCIDENT_SEVERITY_OPTIONS: readonly IncidentOption<IncidentSeverity>[] =
  [
    { value: 'minor', label: 'Minor', tone: 'neutral' },
    { value: 'major', label: 'Major', tone: 'warning' },
    { value: 'critical', label: 'Critical', tone: 'danger' },
  ];

export type IncidentArea = 'system' | 'building' | 'quality';

export const INCIDENT_AREA_OPTIONS: readonly IncidentOption<IncidentArea>[] = [
  { value: 'system', label: 'System', tone: 'primary' },
  { value: 'building', label: 'Building', tone: 'neutral' },
  { value: 'quality', label: 'Quality', tone: 'warning' },
];

/** How to show an answer: `incidentOption(INCIDENT_STATUSES, incident.status)`. */
export function incidentOption<Value extends string>(
  options: readonly IncidentOption<Value>[],
  value: Value,
): IncidentOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
