export interface Size {
  readonly width: number;
  readonly height: number;
}

export interface Box extends Size {
  readonly left: number;
  readonly top: number;
}

export interface Placement {
  readonly side: 'below' | 'above';
  readonly align: 'start' | 'center' | 'end';
  readonly isRightToLeft: boolean;
}

/** Between the trigger and the panel, and between the panel and the screen's edge. */
const GAP = 8;

/**
 * Where a panel goes: next to its trigger, on the other side when there is more room,
 * and always within the screen.
 */
export function placePanel(
  trigger: Box,
  panel: Size,
  screen: Size,
  { side, align, isRightToLeft }: Placement,
): { left: number; top: number; maxHeight: number } {
  const room = {
    above: trigger.top - GAP * 2,
    below: screen.height - trigger.top - trigger.height - GAP * 2,
  };
  const otherSide = side === 'below' ? 'above' : 'below';
  const fits = panel.height <= room[side] || room[side] >= room[otherSide];
  const chosen = fits ? side : otherSide;
  const maxHeight = Math.max(0, room[chosen]);

  const slack = trigger.width - panel.width;
  const isAtLeft = (align === 'start') !== isRightToLeft;
  const shift = align === 'center' ? slack / 2 : isAtLeft ? 0 : slack;
  const furthestLeft = Math.max(GAP, screen.width - panel.width - GAP);

  return {
    left: Math.min(furthestLeft, Math.max(GAP, trigger.left + shift)),
    top:
      chosen === 'below'
        ? trigger.top + trigger.height + GAP
        : trigger.top - GAP - Math.min(panel.height, maxHeight),
    maxHeight,
  };
}
