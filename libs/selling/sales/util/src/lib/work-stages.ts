import type { Order, OrderStatus } from '@marketplace/entities/order/model';

/** Where a sale stands for whoever has to pack it. */
export interface WorkStage {
  /** In the address, such as `?stage=to-pack`. */
  readonly name: string;
  readonly label: string;
  readonly statuses: readonly OrderStatus[];
}

export const WORK_STAGES: readonly WorkStage[] = [
  { name: 'to-pack', label: 'To pack', statuses: ['paid', 'preparing'] },
  { name: 'unpaid', label: 'Not paid yet', statuses: ['placed'] },
  { name: 'pickup', label: 'Waiting for pickup', statuses: ['ready'] },
  { name: 'away', label: 'On its way', statuses: ['shipped'] },
  { name: 'done', label: 'Arrived', statuses: ['delivered'] },
  { name: 'back', label: 'Over', statuses: ['returned', 'cancelled'] },
];

export function stageOf({ status }: Pick<Order, 'status'>): WorkStage {
  return (
    WORK_STAGES.find(({ statuses }) => statuses.includes(status)) ??
    WORK_STAGES[0]
  );
}

/** For a request: `placed,paid`. Everything when nobody knows the stage. */
export function statusesOf(name: string | undefined): string {
  const stage = WORK_STAGES.find((one) => one.name === name);
  return (stage ? [stage] : WORK_STAGES)
    .flatMap(({ statuses }) => statuses)
    .join();
}
