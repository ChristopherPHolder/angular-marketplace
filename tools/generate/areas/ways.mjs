/** Where pages offer the other ways of looking at things, which the entity's ui has. */
import { ENTITIES, entityOf } from '../entities.mjs';
import { waysOf } from '../entities/ways.mjs';
import { many } from './stores.mjs';

const has = (entity) =>
  ENTITIES[entity.name] && !entity.labelOnly
    ? waysOf(entityOf(entity.name))
    : undefined;

/**
 * Around a list, so the usual one is the first way of looking.
 * @returns the markup, and what the page needs for it
 */
export function withWays({ domain, entity, verbs = [] }, items, link, usual) {
  if (!has(entity)) return { markup: usual, members: '' };
  const moves = verbs.length > 0 && entity.statuses.length > 0;
  const editable = moves
    ? ` [editable]="${domain.access === 'permission' ? 'canManage()' : 'true'}" (moved)="moveThese($event.ids, $event.status)"`
    : '';
  return {
    markup: `<entity-${entity.name}-ways [${many(entity)}]="${items}"${link ? ` link="${link}"` : ''}${editable}>
  ${usual}
</entity-${entity.name}-ways>`,
    members: moves
      ? `
  protected moveThese(ids: readonly string[], status: ${entity.typeName}Status): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }`
      : '',
  };
}

export const hasInspector = (entity) => Boolean(has(entity));
export const canQuickEdit = (entity) =>
  Boolean(has(entity)?.one.includes('quick-edit'));
