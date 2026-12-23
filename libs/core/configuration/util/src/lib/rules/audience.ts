/** A line such as "country is Germany". */
export interface AudienceLine {
  readonly field: string;
  readonly comparison: string;
  readonly value?: string | number;
}

/** Lines of which all have to be true, or one. A group can hold others. */
export interface AudienceConditions {
  readonly match: 'all' | 'any';
  readonly rules: readonly (AudienceLine | AudienceConditions)[];
}

/** People who have something in common. The server knows who belongs to it. */
export interface Audience {
  readonly name: string;
  readonly label: string;
  readonly when: AudienceConditions;
}
