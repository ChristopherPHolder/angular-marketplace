import type { FlowStep } from '@marketplace/automation/workflows/util';
import type { IconName } from '@marketplace/design-system/icon';

const ICONS: Readonly<Record<string, IconName>> = {
  trigger: 'play',
  condition: 'compare',
  branch: 'branch',
  wait: 'clock',
  table: 'grid',
  approval: 'thumbs-up',
  action: 'activity',
  end: 'flag',
  'task.start': 'check',
  'message.start': 'mail',
  'notification.send': 'bell',
  'order.change': 'package',
  'listing.change': 'eye',
  'listing.price': 'trend-down',
  'promotion.create': 'gift',
  'case.open': 'help',
  'workflow.start': 'workflow',
};

/** An action has the icon of what it does, everything else one for its type. */
export function stepIcon({
  type,
  uses,
}: Pick<FlowStep, 'type' | 'uses'>): IconName {
  return (type === 'action' && uses && ICONS[uses]) || ICONS[type];
}
