/** What a market can choose about this widget. */
export interface InYourRoomOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const IN_YOUR_ROOM_DEFAULTS: InYourRoomOptions = {
  title: 'In a room',
  attribute: 'room-pictures',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readInYourRoomOptions(
  options: Partial<InYourRoomOptions> = {},
): InYourRoomOptions {
  return { ...IN_YOUR_ROOM_DEFAULTS, ...options };
}
