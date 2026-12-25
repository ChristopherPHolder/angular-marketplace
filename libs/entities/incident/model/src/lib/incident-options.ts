import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const INCIDENT_STATUSES = [
  {
    value: 'open',
    label: 'Open',
    tone: 'danger',
    next: ['working', 'resolved'],
    isOpen: true,
    step: 'Open again',
  },
  {
    value: 'working',
    label: 'Being worked on',
    tone: 'warning',
    next: ['resolved', 'open'],
    isOpen: true,
    step: 'Start work',
  },
  {
    value: 'resolved',
    label: 'Solved',
    tone: 'success',
    next: ['open'],
    step: 'Mark as resolved',
  },
] as const satisfies readonly KindStatus[];

export type IncidentStatus = ChoiceIn<typeof INCIDENT_STATUSES>;

export const INCIDENT_SEVERITY_OPTIONS = [
  { value: 'minor', label: 'Minor', tone: 'neutral' },
  { value: 'major', label: 'Major', tone: 'warning' },
  { value: 'critical', label: 'Critical', tone: 'danger' },
] as const satisfies readonly KindChoice[];

export type IncidentSeverity = ChoiceIn<typeof INCIDENT_SEVERITY_OPTIONS>;

export const INCIDENT_AREA_OPTIONS = [
  { value: 'system', label: 'System', tone: 'primary' },
  { value: 'building', label: 'Building', tone: 'neutral' },
  { value: 'quality', label: 'Quality', tone: 'warning' },
] as const satisfies readonly KindChoice[];

export type IncidentArea = ChoiceIn<typeof INCIDENT_AREA_OPTIONS>;
