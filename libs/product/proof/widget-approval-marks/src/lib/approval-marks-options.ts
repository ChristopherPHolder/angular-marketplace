/** What a market can choose about this widget. */
export interface ApprovalMarksOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const APPROVAL_MARKS_DEFAULTS: ApprovalMarksOptions = {
  title: 'Approval marks',
  attribute: 'approval-marks',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readApprovalMarksOptions(
  options: Partial<ApprovalMarksOptions> = {},
): ApprovalMarksOptions {
  return { ...APPROVAL_MARKS_DEFAULTS, ...options };
}
