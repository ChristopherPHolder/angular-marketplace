import type { Market } from './market';

/** During maintenance people still see a page, but can't do anything. */
export function canBeVisited({ status }: Market): boolean {
  return status === 'live' || status === 'maintenance';
}

/** `purchase` stands for everything in it. */
export function hasModule({ modules }: Market, module: string): boolean {
  return modules.some((one) => one === module || one.startsWith(`${module}/`));
}
